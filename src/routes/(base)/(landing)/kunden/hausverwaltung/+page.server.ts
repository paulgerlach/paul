import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq, figures } from "$lib/landing/pages/hausverwaltung/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Messdienst für Hausverwaltungen | Heidi Systems",
		description:
			"Funkzähler, Fernablesung und Heizkostenabrechnung aus einer Hand: ohne Ablesetermine, mit Verbrauchsinfo für Mieter und Daten in Ihrer Software.",
		ogTitle: "Messdienst für Hausverwaltungen mit Heidi",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
	figures: figures(Date.now()),
});
