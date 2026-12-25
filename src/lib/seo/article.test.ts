import { describe, expect, it } from "vitest";
import { articleJsonLd } from "./article";

const article = {
	uid: "eichfristen",
	title: "Eichfristen </script>",
	author: "Chris Nagel",
	published: "2025-06-20",
	updated: "2026-12-25T18:00:00+00:00",
};
const parse = (tag: string) =>
	JSON.parse(tag.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, ""));

describe("articleJsonLd", () => {
	it("names author, publisher and dates", () => {
		expect(parse(articleJsonLd(article))).toMatchObject({
			"@type": "BlogPosting",
			headline: article.title,
			author: { "@type": "Person", name: "Chris Nagel" },
			publisher: { name: "Heidi Systems" },
			datePublished: "2025-06-20",
			dateModified: "2026-12-25T18:00:00+00:00",
			mainEntityOfPage: "https://heidisystems.com/blog/eichfristen",
		});
	});

	it("can't end the script block early", () => {
		expect(articleJsonLd(article).match(/<\/script>/g)).toHaveLength(1);
	});

	it("falls back to the company without an author", () => {
		expect(
			parse(articleJsonLd({ ...article, author: null })).author["@type"],
		).toBe("Organization");
	});
});
