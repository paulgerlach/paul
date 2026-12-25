import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq } from "$lib/landing/pages/schnittstellen/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Schnittstellen zu ERP und CRM | Heidi Systems",
		description:
			"Verbrauchsdaten und fertige Heizkostenabrechnungen landen direkt in Ihrer ERP- oder CRM-Software. Kein Abtippen, kein Softwarewechsel.",
		ogTitle: "Eine Plattform pflegen. Nicht zwei.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
});
