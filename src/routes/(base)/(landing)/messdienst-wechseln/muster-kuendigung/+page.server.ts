import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Muster-Kündigung für den Messdienst | Heidi Systems",
		description:
			"Kündigung für Ihren Messdienst in zwei Minuten erstellen, auch für mehrere Liegenschaften. Kostenlos als Word oder PDF, ohne Anmeldung.",
		ogTitle: "Messdienst kündigen. In zwei Minuten.",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	// The single time source of the page: the letter's date (SSR renders it,
	// the client clock takes over on mount).
	now: Date.now(),
});
