import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq } from "$lib/landing/pages/sicherheit/content";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Sicherheit und Datenschutz | Heidi Systems",
		description:
			"Ihre Verbrauchs-, Stamm- und Mieterdaten liegen auf Servern in Deutschland und werden nach DSGVO und BDSG verarbeitet. Alle Details im Überblick.",
		ogTitle: "Ihre Daten bleiben in Deutschland.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
});
