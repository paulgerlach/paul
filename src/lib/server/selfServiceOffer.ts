/**
 * The offer of /self-service's Zählercheck: `/api/self-service` receives the
 * wizard's state when the offer is made (`created`) and when the visitor asks
 * for it by email (`requested`). The first stores it (`self_service_results`:
 * the questions as asked with the answers, the raw state, the files) and
 * answers with the row's `ref` (its id and a key, which only that browser
 * holds); the second updates the row through it. Each send answers with
 * signed upload URLs for the files that have none yet; the browser PUTs them
 * to the bucket `self-service`, and files no longer chosen are deleted. Then
 * Make.com (`selfserviceoffer`) gets the result page's link
 * (/self-service-result/<token>) for sales, who send the offer PDF: once per
 * offer, with the first send that gets through (`created`, or `requested`
 * when that one failed); `data.notified` records it. Each send also stores the
 * offer's documents as PDFs from the state it carries (same paths, so the
 * latest replaces the last); if that fails the offer still goes through and
 * the result page says the document is missing.
 *
 * Never log the name, email, phone, company or address. The log lines carry
 * the stage only.
 */
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { env } from "$env/dynamic/private";
import { eq } from "drizzle-orm";
import { z } from "zod";
import {
	selfServiceOfferSchema,
	type OfferFile,
	type OfferResponse,
	type SelfServiceRecord,
	type StoredDocument,
	type StoredFile,
} from "$lib/forms/selfServiceOffer";
import {
	noFiles,
	offerFileName,
	offerParts,
	priceList,
	validate,
	type Files,
	type Offer,
	type State,
} from "$lib/landing/pages/self-service/wizard/model";
import { offerPdf } from "$lib/landing/pages/self-service/wizard/offerPdf";
import {
	sheet,
	sheetAnswer,
	sheetSlots,
} from "$lib/landing/pages/self-service/wizard/sheet";
import { ROUTE_SELF_SERVICE_RESULT } from "$lib/routes";
import { isGibberish, spamTrapReason } from "$lib/server/contact";
import { getDb } from "$lib/server/db";
import { selfServiceResults } from "$lib/server/db/schema";
import { checkIPRateLimit } from "$lib/server/rateLimit";
import { putObject, removeObjects, signedUploadUrl } from "$lib/server/storage";
import { uuidv7 } from "$lib/server/uuid";
import { sendWebhookEventOrThrow } from "$lib/server/webhooks";

export const BUCKET = "self-service";

/**
 * "sent", or "blocked" (answered like a success), "invalid", "failed". A
 * stored offer whose notification failed still answers with its `body`, so
 * the files upload and the retry updates the same row.
 */
export type OfferResult =
	| { status: "sent"; body: OfferResponse }
	| { status: "failed"; body?: OfferResponse }
	| { status: "blocked" | "invalid" };

const ALPHABET =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** 22 random characters of [A-Za-z0-9] (`SECRET`), without modulo bias. */
export function randomSecret(length = 22) {
	let out = "";
	while (out.length < length) {
		for (const b of crypto.getRandomValues(new Uint8Array(length * 2)))
			if (b < 248 && out.length < length) out += ALPHABET[b % 62];
	}
	return out;
}

const hash = (key: string) => createHash("sha256").update(key).digest("hex");

function sameHash(a: string, b: string) {
	const x = Buffer.from(a);
	const y = Buffer.from(b);
	return x.length === y.length && timingSafeEqual(x, y);
}

/** A stored file's path: under the row's id, a random name, the extension. */
function filePath(id: string, name: string) {
	const ext = /\.([A-Za-z0-9]{1,5})$/.exec(name)?.[1]?.toLowerCase();
	return `${id}/${randomUUID()}${ext ? `.${ext}` : ""}`;
}

/** Makes and stores the offer's documents; an empty list if that fails. */
export async function storeDocuments(
	id: string,
	s: State,
	offer: Offer,
	stage: string,
	files: Files = noFiles,
): Promise<StoredDocument[]> {
	try {
		return await Promise.all(
			offerParts(s, offer).map(async (part) => {
				const path = `${id}/angebot-${part.id}.pdf`;
				await putObject(
					BUCKET,
					path,
					offerPdf(s, offer, part, files),
					"application/pdf",
				);
				return {
					kind: part.kind,
					id: part.id,
					title: part.title,
					name: offerFileName(s, offer, part.title),
					path,
				};
			}),
		);
	} catch (error) {
		console.error(`[SELF-SERVICE] Storing the offer failed (${stage}):`, error);
		return [];
	}
}

const blocked = (reason: string): OfferResult => {
	console.log(`[SELF-SERVICE][SPAM] Blocked: ${reason}`);
	return { status: "blocked" };
};

export async function handleSelfServiceOffer(
	body: unknown,
	ip: string,
	origin: string,
	page: string,
): Promise<OfferResult> {
	const raw = (body ?? {}) as Record<string, unknown>;
	const trap = spamTrapReason({ _hp: raw.website, _t: raw._t });
	if (trap) return blocked(trap);

	const parsed = selfServiceOfferSchema.safeParse(body);
	if (!parsed.success) {
		console.log(
			"[SELF-SERVICE] Validation failed:",
			z.flattenError(parsed.error).fieldErrors,
		);
		return { status: "invalid" };
	}
	const { stage, state: s, ref, files } = parsed.data;
	// The wizard only makes an offer with a contact and an address.
	if (
		!s.ang ||
		validate("kontakt", s, () => 0) ||
		validate("adr", s, () => 0)
	) {
		console.log(`[SELF-SERVICE] Incomplete offer (${stage})`);
		return { status: "invalid" };
	}
	if (isGibberish(s.k.vn) || isGibberish(s.k.nn))
		return blocked(`gibberish detected (${stage})`);

	// Two sends per offer; the e2e server (KITCHEN_SINK=1) sends more.
	const limit = env.KITCHEN_SINK ? 100 : 10;
	if (!checkIPRateLimit(`self-service:${ip}`, limit, 600).allowed)
		return blocked(`rate limit exceeded for IP: ${ip}`);

	// Only files of drop zones the visitor still sees.
	const slots = sheetSlots(sheet(s));
	const chosen = files
		.map((f, i) => ({ f, i }))
		.filter(({ f }) => slots.has(f.slot));
	// The photos change some check points (a photo instead of the details).
	const count: Files = (slot) =>
		chosen.filter(({ f }) => f.slot === slot).length;
	const asked = sheet(s, count);

	const db = getDb();
	let res: OfferResponse;
	let token: string;
	let id: string;
	let data: SelfServiceRecord;
	try {
		let row = ref
			? (
					await db
						.select()
						.from(selfServiceResults)
						.where(eq(selfServiceResults.id, ref.id))
				)[0]
			: undefined;
		if (row && ref && !sameHash(row.edit_key_hash, hash(ref.key)))
			row = undefined;
		if (ref && !row) {
			console.log(`[SELF-SERVICE] Unknown ref (${stage})`);
			return { status: "invalid" };
		}

		id = row?.id ?? uuidv7();
		const before = row?.data.files ?? [];
		const known = new Map(before.map((f) => [f.path, f]));
		const kept: StoredFile[] = [];
		const fresh: { i: number; file: StoredFile }[] = [];
		for (const { f, i } of chosen) {
			const old = f.path ? known.get(f.path) : undefined;
			if (old) kept.push(old);
			else
				fresh.push({
					i,
					file: { ...withoutPath(f), path: filePath(id, f.name) },
				});
		}
		const keptPaths = new Set(kept.map((f) => f.path));
		const documents = await storeDocuments(id, s, s.ang, stage, count);
		const docPaths = new Set(documents.map((d) => d.path));
		const gone = [
			...before.filter((f) => !keptPaths.has(f.path)).map((f) => f.path),
			// The billing's own document, when it's no longer chosen.
			...(row?.data.documents ?? [])
				.filter((d) => !docPaths.has(d.path))
				.map((d) => d.path),
		];

		const uploads = await Promise.all(
			fresh.map(async ({ i, file }) => ({
				i,
				path: file.path,
				url: await signedUploadUrl(BUCKET, file.path),
			})),
		);
		data = {
			version: 1,
			stage,
			sheet: asked,
			state: s,
			files: [...kept, ...fresh.map((x) => x.file)],
			documents,
			notified: row?.data.notified,
		};
		const now = new Date().toISOString();
		let key: string | undefined;
		if (row) {
			token = row.token;
			await db
				.update(selfServiceResults)
				.set({
					offer_number: s.ang.nr,
					data,
					updated_at: now,
					...(stage === "requested" ? { requested_at: now } : {}),
				})
				.where(eq(selfServiceResults.id, id));
		} else {
			token = randomSecret();
			key = randomSecret();
			await db.insert(selfServiceResults).values({
				id,
				token,
				edit_key_hash: hash(key),
				offer_number: s.ang.nr,
				data,
				requested_at: stage === "requested" ? now : null,
			});
		}
		if (gone.length)
			await removeObjects(BUCKET, gone).catch((error) =>
				console.error("[SELF-SERVICE] Deleting files failed:", error),
			);
		res = { success: true, ref: key ? { id, key } : undefined, uploads };
	} catch (error) {
		console.error(`[SELF-SERVICE] Saving failed (${stage}):`, error);
		return { status: "failed" };
	}

	if (data.notified) {
		console.log(`[SELF-SERVICE] Saved (${stage})`);
		return { status: "sent", body: res };
	}
	try {
		await sendWebhookEventOrThrow("selfserviceoffer", s.k.mail.trim(), {
			stage,
			offer_number: s.ang.nr,
			first_name: s.k.vn.trim(),
			last_name: s.k.nn.trim(),
			installer: sheetAnswer(asked, "Wer soll die Geräte montieren?"),
			price_per_year: sheetAnswer(asked, "Pro Jahr (netto)"),
			price_list: priceList(s),
			result_url: `${origin}${ROUTE_SELF_SERVICE_RESULT}/${token}`,
			// The stored sheet (`data.sheet`): every question as asked with its answer.
			answers: JSON.stringify(asked),
			page,
		});
	} catch (error) {
		console.error(`[SELF-SERVICE] Sending failed (${stage}):`, error);
		return { status: "failed", body: res };
	}
	await db
		.update(selfServiceResults)
		.set({ data: { ...data, notified: true } })
		.where(eq(selfServiceResults.id, id))
		.catch((error) =>
			console.error(`[SELF-SERVICE] Marking as sent failed (${stage}):`, error),
		);
	console.log(`[SELF-SERVICE] Sent (${stage})`);
	return { status: "sent", body: res };
}

function withoutPath(f: OfferFile): Omit<StoredFile, "path"> {
	return { slot: f.slot, name: f.name, type: f.type, size: f.size };
}
