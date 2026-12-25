import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Neuigkeiten und Produkt-Updates | Heidi Systems",
		description:
			"Neue Funktionen, kostenlose Werkzeuge und Partnerschaften von Heidi, dazu die wichtigsten Fristen der Heizkostenverordnung.",
		ogTitle: "Neuigkeiten von Heidi.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
});
