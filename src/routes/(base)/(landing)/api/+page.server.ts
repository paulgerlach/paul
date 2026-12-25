import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "API-Dokumentation nach bved-Standard | Heidi Systems",
		description:
			"Verbrauchsdaten, Nutzerwechsel und Dokumente per Webservice in Ihrer Software. Mit Schnellstart, Authentifizierung, Endpunkten und Statuscodes.",
		ogTitle: "Verbrauchsdaten direkt in Ihre Software. Nach bved-Standard.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
});
