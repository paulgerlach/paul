import { describe, expect, it } from "vitest";
import { isCitySlug } from "$lib/landing/pages/messdienstanbieter-city/cities";
import { SITE_PAGES } from "$lib/sitePages";
import { REDIRECTS, redirectFor, withQuery } from "./redirects";

describe("redirectFor", () => {
	it("sends a merged blog post to its replacement", () => {
		expect(redirectFor("/blog/messdienst-berlin")).toEqual({
			to: "/messdienst/berlin",
			status: 301,
		});
		expect(Object.keys(REDIRECTS)).toHaveLength(194);
	});

	it("sends the blog URLs ChatGPT invented to a page that answers", () => {
		expect(redirectFor("/blog/messdienst-kosten")?.to).toBe("/preise");
		expect(redirectFor("/blog/heizkostenabrechnung-weg/")?.to).toBe(
			"/kunden/weg-verwaltung",
		);
		expect(redirectFor("/blog/heizkostenverordnung-pflichten")?.to).toBe(
			"/heizkostenverordnung",
		);
	});

	it("never redirects twice, nor to a city without a page", () => {
		for (const { to } of Object.values(REDIRECTS)) {
			expect(redirectFor(to)).toBeNull();
			const city = to.match(/^\/messdienst\/(.+)$/)?.[1];
			if (city) expect(isCitySlug(city)).toBe(true);
			else if (!to.startsWith("/blog/"))
				expect(SITE_PAGES.map((p) => p.path)).toContain(to);
			else expect(to).toMatch(/^\/blog\/[a-z0-9-]+$/);
		}
	});

	it("keeps the pages that are back at their old URL", () => {
		for (const path of ["/preise", "/geraete", "/datenschutzhinweise"])
			expect(redirectFor(path)).toBeNull();
	});

	it("leaves every other path alone", () => {
		for (const path of [
			"/blog",
			"/preview",
			"/preview/blog/x",
			"/",
			"/kontakt",
			"/preise/",
			"/toString",
			"/constructor",
		])
			expect(redirectFor(path)).toBeNull();
	});
});

describe("withQuery", () => {
	it("keeps the query string before the fragment", () => {
		expect(withQuery("/messdienst-wechseln#start", "?x=1")).toBe(
			"/messdienst-wechseln?x=1#start",
		);
		expect(withQuery("/funktionen", "?utm_source=a&b=2")).toBe(
			"/funktionen?utm_source=a&b=2",
		);
	});

	it("adds nothing without a query string", () => {
		expect(withQuery("/messdienst-wechseln#start", "")).toBe(
			"/messdienst-wechseln#start",
		);
	});
});
