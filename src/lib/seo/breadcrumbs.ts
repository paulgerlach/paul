import {
	ROUTE_BLOG,
	ROUTE_GERAETE,
	ROUTE_MESSDIENSTWECHSEL,
	ROUTE_PARTNERSCHAFTEN,
} from "$lib/routes";
import { SITE_URL } from "$lib/seo/site";

/** The pages that have pages below them, by path. */
const PARENTS: Record<string, string> = {
	[ROUTE_BLOG]: "Blog",
	[ROUTE_GERAETE]: "Geräte",
	[ROUTE_MESSDIENSTWECHSEL]: "Messdienst wechseln",
	[ROUTE_PARTNERSCHAFTEN]: "Partner",
};

/**
 * The BreadcrumbList structured data of the page at `path` as a complete
 * `<script type="application/ld+json">` tag, or "" for the home. `title` is
 * the page's title; the company name after "|" is left out.
 */
export function breadcrumbJsonLd(path: string, title: string): string {
	if (path === "/") return "";
	const parent = Object.keys(PARENTS).find((p) => path.startsWith(`${p}/`));
	const trail = [
		{ name: "Startseite", item: SITE_URL },
		...(parent ? [{ name: PARENTS[parent], item: SITE_URL + parent }] : []),
		{ name: title.replace(/\s*\|[^|]*$/, ""), item: SITE_URL + path },
	];
	const json = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: trail.map((entry, i) => ({
			"@type": "ListItem",
			position: i + 1,
			...entry,
		})),
	}).replace(/</g, "\\u003c");
	// Split so the closing tag doesn't end a <script> block it's written in.
	return `<script type="application/ld+json">${json}<` + "/script>";
}
