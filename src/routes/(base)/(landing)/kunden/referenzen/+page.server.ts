import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { LAUNCHED } from "$lib/landing/launch";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		title: "Heidi Systems Erfahrungen: Das sagen Kunden",
		description:
			"Erfahrungen mit Heidi Systems: Kunden berichten über pünktliche Ablesung, automatische Verbrauchserfassung und die Installation der Zähler.",
		// Until its go-live gate is done (§2).
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
});
