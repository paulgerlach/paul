import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq } from "$lib/landing/pages/wohnungsunternehmen/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Messdienst für Wohnungsunternehmen | Heidi Systems",
		description:
			"Große Bestände geordnet umstellen: Portfolio-Check, Pilotobjekt und Rollout mit festem Ansprechpartner. Eigenes Angebot ab 1.000 Einheiten.",
		ogTitle: "Große Bestände. Strukturiert umgestellt.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
});
