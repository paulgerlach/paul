import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Heizkostenverordnung: Leitfaden mit Check | Heidi",
		description:
			"Alle Pflichten im Überblick: Verbrauchserfassung, Fernablesung, Kostenverteilung, CO₂-Kosten und Kürzungsrechte. Mit Paragrafen und Check.",
		ogTitle: "Die Heizkostenverordnung. Einfach erklärt.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
});
