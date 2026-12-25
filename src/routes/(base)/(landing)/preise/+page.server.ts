import { DEFAULT_CHROME } from "$lib/landing/chrome";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = () => ({
	seo: {
		// Drafts for the content owner (go-live gate §2). Indexed from the
		// start: the page replaces the live /preise.
		title: "Preise: Gerätemiete und Heizkostenabrechnung | Heidi Systems",
		description:
			"Sie zahlen pro Gerät und pro Wohnung für die Heizkostenabrechnung. Die Kosten sind meist umlagefähig, nicht aber die Miete für Rauchwarnmelder.",
		ogTitle:
			"Sie zahlen pro verbautem Gerät. Und reichen es an die Mieter weiter.",
	},
	landing: DEFAULT_CHROME,
});
