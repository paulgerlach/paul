import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (ongoing-tasks/go-live-gates.md §1).
		// Indexed: the page replaces a live URL.
		title: "Datenschutzerklärung | Heidi Systems",
		description:
			"Welche personenbezogenen Daten Heidi Systems auf dieser Website verarbeitet, zu welchem Zweck, und welche Rechte Sie nach der DSGVO haben.",
	},
	landing: DEFAULT_CHROME,
});
