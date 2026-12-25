import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq, figures } from "$lib/landing/pages/mietverwaltung/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Messdienst für Mietverwaltungen | Heidi Systems",
		description:
			"Heizkostenabrechnung rechtzeitig zur Betriebskostenabrechnung, mit Funkzählern, Zwischenablesung beim Mieterwechsel und Verbrauchsinfo.",
		ogTitle: "Messdienst für Mietverwaltungen mit Heidi",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
	figures: figures(Date.now()),
});
