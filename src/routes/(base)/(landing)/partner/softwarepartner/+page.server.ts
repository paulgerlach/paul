import { LAUNCHED } from "$lib/landing/launch";
import { DEFAULT_CHROME } from "$lib/landing/chrome";
import { faq } from "$lib/landing/pages/softwarepartner/content";
import { ROUTE_SOFTWAREPARTNER } from "$lib/routes";
import {
	emptySoftwarePartnerForm,
	handleSoftwarePartnerInquiry,
} from "$lib/server/softwarePartnerInquiry";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => ({
	seo: {
		// Drafts for the content owner (plan §4.4).
		title: "Softwarepartner werden | Heidi Systems",
		description:
			"Verbräuche, Heizkostenabrechnungen und Stammdaten fließen direkt in Ihre ERP-, CRM- oder Abrechnungssoftware. Eine Anbindung für alle Kunden.",
		ogTitle: "Softwarepartner von Heidi Systems",
		// Until its go-live gate is done (plan §4.4). Then also add it to the sitemap.
		noindex: !LAUNCHED,
		keepCanonical: true,
	},
	landing: DEFAULT_CHROME,
	faq: faq.items,
	partnerForm: await emptySoftwarePartnerForm(),
});

export const actions: Actions = {
	default: (event) =>
		handleSoftwarePartnerInquiry(event, { page: ROUTE_SOFTWAREPARTNER }),
};
