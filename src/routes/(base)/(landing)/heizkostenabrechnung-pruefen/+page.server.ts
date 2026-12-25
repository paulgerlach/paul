import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Heizkostenabrechnung prüfen: Gratis-Check | Heidi",
		description:
			"Heizkostenabrechnung hochladen oder Werte eingeben: Der Checker zeigt Mietern, ob sie kürzen dürfen. Kostenlos und mit Musterschreiben.",
		ogTitle: "Heizkostenabrechnung jetzt überprüfen.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	// The single time source of the page: the rules' "today" and the
	// example's receipt date (the client clock takes over on mount).
	now: Date.now(),
});
