import { randomBytes } from "node:crypto";

/** The first byte of every id, so every id starts with "34". */
const PREFIX = 0x34;
/** The time in an id counts milliseconds from here (2026-01-01 UTC). */
export const UUID_EPOCH = Date.UTC(2026, 0, 1);
const MAX_MS = 2 ** 40 - 1;

/**
 * A UUIDv7 (RFC 9562's layout: version 7, variant 10) whose 48-bit time field
 * is the byte 0x34, then 40 bits of milliseconds since `UUID_EPOCH`, then 74
 * random bits. So every id starts with "34" and ids sort by creation time, as
 * text and in Postgres (ids of the same millisecond in any order), until 2060
 * (2^40 ms after the epoch). The time field isn't Unix time, so tools that
 * read a UUIDv7's time (Postgres 17's `uuid_extract_timestamp`) get a wrong
 * date. It shows when it was made: never use it as a secret.
 */
export function uuidv7(now = Date.now()) {
	const ms = Math.min(Math.max(now - UUID_EPOCH, 0), MAX_MS);
	const b = randomBytes(16);
	b[0] = PREFIX;
	b.writeUIntBE(ms, 1, 5);
	b[6] = (b[6] & 0x0f) | 0x70;
	b[8] = (b[8] & 0x3f) | 0x80;
	return b
		.toString("hex")
		.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
