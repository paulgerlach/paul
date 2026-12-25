import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq } from "$lib/landing/pages/asset-manager/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Verbrauchsdaten für Asset Manager | Heidi Systems",
		description:
			"Eine Datenbasis für alle Objekte und Verwaltungen: fernablesbare Zähler, monatliche Verbräuche und Abrechnungen in einem Dashboard.",
		ogTitle: "Verbräuche im ganzen Portfolio. Auf einen Blick.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
});
