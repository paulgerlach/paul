import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import {
	faqItems,
	figures,
} from "$lib/landing/pages/verbrauchsinformation/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => {
	const now = Date.now();
	return {
		seo: {
			// Drafts for the content owner (plan §4.4).
			title: "Verbrauchsinformation (uVI) für Mieter | Heidi Systems",
			description:
				"Die monatliche Verbrauchsinformation nach § 6a HeizkostenV, automatisch für jede Wohnung: Verbrauch in kWh und alle Pflichtvergleiche.",
			ogTitle: "uVI: Unterjährige Verbrauchsinformation mit Heidi",
			// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
			noindex: !LAUNCHED,
			keepCanonical: true,
		},
		landing: DEFAULT_CHROME,
		faq: faqItems(now),
		figures: figures(now),
	};
};
