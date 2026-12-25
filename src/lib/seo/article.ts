import { organizationJsonLd } from "$lib/seo/organization";
import { SITE_URL } from "$lib/seo/site";

type Article = {
	uid: string;
	title: string;
	description?: string;
	image?: string;
	author?: string | null;
	published: string;
	updated: string;
};

/**
 * The BlogPosting structured data of a post as a complete
 * `<script type="application/ld+json">` tag, for `{@html}` in
 * `<svelte:head>`. Every "<" is escaped, so CMS text can't end the script.
 */
export function articleJsonLd(article: Article): string {
	const [organization] = organizationJsonLd["@graph"];
	const publisher = {
		"@type": "Organization",
		"@id": organization["@id"],
		name: organization.name,
		url: SITE_URL,
		logo: organization.logo,
	};
	const json = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: article.title,
		description: article.description,
		image: article.image,
		datePublished: article.published,
		dateModified: article.updated,
		author: article.author
			? {
					"@type": "Person",
					name: article.author,
					worksFor: { "@id": publisher["@id"] },
				}
			: publisher,
		publisher,
		mainEntityOfPage: `${SITE_URL}/blog/${article.uid}`,
		inLanguage: "de-DE",
	}).replace(/</g, "\\u003c");
	// Split so the closing tag doesn't end a <script> block it's written in.
	return `<script type="application/ld+json">${json}<` + "/script>";
}
