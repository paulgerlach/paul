import type { Content } from "@prismicio/client";
import { describe, expect, it } from "vitest";
import { SITE_PAGES } from "$lib/sitePages";
import { cleanPostLinks, resolveBlogLink } from "./blogLinks";
import { relatedTo, TOPIC_UIDS } from "./blogTopics";
import { MERGED_POST_TARGETS } from "./mergedPosts";

describe("resolveBlogLink", () => {
	it.each([
		["https://www.heidisystems.com/blog/messdienst", "/blog/messdienst"],
		["https://heidisystems.com/blog/messdienst/", "/blog/messdienst"],
		["https://www.heidisystems.com/blog/funkzaehler", "/blog/funkablesung"],
		["/blog/messdienst-berlin?a=1#b", "/messdienst/berlin?a=1#b"],
		[" heidisystems.com", "/"],
		["https://www.heidisystems.com/", "/"],
		[
			"https://heidisystems.com.example.org/x",
			"https://heidisystems.com.example.org/x",
		],
		["https://lexetius.com/2010,6659", "https://lexetius.com/2010,6659"],
		["WEG Hausverwaltung Kosten", null],
	])("%s", (url, expected) => {
		expect(resolveBlogLink(url)).toBe(expected);
	});
});

describe("cleanPostLinks", () => {
	it("links each other page once and never the post itself", () => {
		const link = (url: string) => ({
			type: "hyperlink",
			start: 0,
			end: 1,
			data: { link_type: "Web", url, target: "_blank" },
		});
		const spans = [
			{ type: "strong", start: 0, end: 1 },
			link("https://www.heidisystems.com/blog/messdienst"),
			link("https://www.heidisystems.com/blog/funkzaehler"),
			link("https://heidisystems.com/blog/funkablesung"),
			link("https://example.org/"),
		];
		const post = {
			uid: "messdienst",
			data: {
				slices: [
					{
						slice_type: "rich_text_block",
						primary: {
							rishtextblock: [{ type: "paragraph", text: "x", spans }],
						},
					},
				],
			},
		} as unknown as Content.BlogpostDocument;
		const [slice] = cleanPostLinks(post).data.slices;
		expect(slice?.primary).toEqual({
			rishtextblock: [
				{
					type: "paragraph",
					text: "x",
					spans: [
						spans[0],
						{
							...spans[2],
							data: { link_type: "Web", url: "/blog/funkablesung" },
						},
						spans[4],
					],
				},
			],
		});
	});
});

describe("relatedTo", () => {
	it("links every post from three others and to a page of the site", () => {
		const inbound = new Map<string, number>();
		for (const uid of TOPIC_UIDS) {
			const { uids, offer } = relatedTo(uid)!;
			expect(uids).not.toContain(uid);
			expect(SITE_PAGES.map((p) => p.path)).toContain(offer.href);
			for (const id of uids) inbound.set(id, (inbound.get(id) ?? 0) + 1);
		}
		expect(new Set(TOPIC_UIDS).size).toBe(TOPIC_UIDS.length);
		for (const uid of TOPIC_UIDS) {
			expect(inbound.get(uid)).toBe(3);
			expect(MERGED_POST_TARGETS.has(uid)).toBe(false);
		}
	});

	it("covers the target of every merged post", () => {
		for (const to of MERGED_POST_TARGETS.values())
			if (to.startsWith("/blog/"))
				expect(TOPIC_UIDS).toContain(to.slice("/blog/".length));
	});

	it("knows no topic for a new post", () => {
		expect(relatedTo("neu")).toBeNull();
	});
});
