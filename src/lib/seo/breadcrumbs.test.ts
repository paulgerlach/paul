import { describe, expect, it } from "vitest";
import { breadcrumbJsonLd } from "./breadcrumbs";

const names = (path: string, title: string) =>
	JSON.parse(
		breadcrumbJsonLd(path, title).replace(/<\/?script[^>]*>/g, ""),
	).itemListElement.map((entry: { name: string }) => entry.name);

describe("breadcrumbJsonLd", () => {
	it("names the parent of a post", () => {
		expect(names("/blog/eichfristen", "Eichfristen")).toEqual([
			"Startseite",
			"Blog",
			"Eichfristen",
		]);
	});

	it("leaves out the company and folders without a page", () => {
		expect(
			names("/kunden/hausverwaltung", "Messdienst | Heidi Systems"),
		).toEqual(["Startseite", "Messdienst"]);
	});

	it("is empty on the home", () => {
		expect(breadcrumbJsonLd("/", "Heidi Systems")).toBe("");
	});
});
