import type { Content, RichTextField } from "@prismicio/client";
import { MERGED_POST_TARGETS } from "$lib/server/mergedPosts";

const OWN_HOST =
	/^\s*(?:https?:\/\/)?(?:www\.)?heidisystems\.com(?=[/?#]|\s*$)/i;

/**
 * A post's link target as it should render: links into the site become paths
 * and skip the redirect of a merged post. Null if the URL can't work.
 */
export function resolveBlogLink(url: string): string | null {
	const path = url.trim().replace(OWN_HOST, "") || "/";
	if (!/^[/?#]/.test(path))
		return /^(?:https?:\/\/|mailto:|tel:)\S+$/i.test(path) ? path : null;
	const [, page, rest] = path.match(/^([^?#]*?)\/?((?:[?#].*)?)$/)!;
	const merged = page.startsWith("/blog/")
		? MERGED_POST_TARGETS.get(page.slice("/blog/".length))
		: undefined;
	return (merged ?? (page || "/")) + rest;
}

/** Cleans one field's links; `seen` holds the targets already linked. */
function cleanField(field: RichTextField, seen: Set<string>): RichTextField {
	return field.map((block) => {
		if (!("spans" in block)) return block;
		const spans = block.spans.flatMap(
			(span): (typeof block.spans)[number][] => {
				if (span.type !== "hyperlink") return [span];
				const url = "url" in span.data ? span.data.url : undefined;
				const to = url ? resolveBlogLink(url) : null;
				if (!to || seen.has(to)) return [];
				seen.add(to);
				// External links keep their data (they may open a new tab).
				return to.startsWith("/")
					? [{ ...span, data: { link_type: "Web" as const, url: to } }]
					: [span];
			},
		);
		return { ...block, spans };
	}) as RichTextField;
}

/**
 * The post with working links: each target once, none to the post itself, and
 * those that can't work as plain text. The posts were written with full www
 * URLs, many of them to posts that have been merged since.
 */
export function cleanPostLinks(
	post: Content.BlogpostDocument,
): Content.BlogpostDocument {
	const seen = new Set([`/blog/${post.uid}`]);
	const slices = post.data.slices.map((slice) =>
		slice.slice_type === "rich_text_block"
			? {
					...slice,
					primary: {
						...slice.primary,
						rishtextblock: cleanField(slice.primary.rishtextblock, seen),
					},
				}
			: slice,
	) as typeof post.data.slices;
	return { ...post, data: { ...post.data, slices } };
}
