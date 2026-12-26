import { MERGED_POST_TARGETS } from "$lib/server/mergedPosts";

/**
 * Blog URLs that never existed but that ChatGPT links to (404s in Search
 * Console, December 2026), and the page that answers the question.
 */
const INVENTED_POSTS: Record<string, string> = {
	"/blog/heizkostenabrechnung-weg": "/kunden/weg-verwaltung",
	"/blog/heizkostenverordnung-pflichten": "/heizkostenverordnung",
	"/blog/messdienst-kosten": "/preise",
};

export type Redirect = { to: string; status: 301 | 307 };

/**
 * Old URLs of the site and where they live now: the blog posts merged into
 * another page (mergedPosts.ts) and the invented ones above. A page URL that
 * moves gets its entry here.
 */
export const REDIRECTS: Record<string, Redirect> = Object.fromEntries(
	[
		...Array.from(
			MERGED_POST_TARGETS,
			([uid, to]) => [`/blog/${uid}`, to] as const,
		),
		...Object.entries(INVENTED_POSTS),
	].map(([from, to]) => [from, { to, status: 301 }]),
);

/** The redirect for a path, ignoring one trailing slash; null if none. */
export function redirectFor(pathname: string): Redirect | null {
	const path =
		pathname.length > 1 && pathname.endsWith("/")
			? pathname.slice(0, -1)
			: pathname;
	return Object.hasOwn(REDIRECTS, path) ? REDIRECTS[path] : null;
}

/** `to` with the visitor's query string (`?…` or ""), before any `#fragment`. */
export function withQuery(to: string, search: string): string {
	if (!search) return to;
	const hash = to.indexOf("#");
	return hash === -1
		? `${to}${search}`
		: `${to.slice(0, hash)}${search}${to.slice(hash)}`;
}
