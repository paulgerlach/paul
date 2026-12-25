import {
	ROUTE_FRISTENRECHNER,
	ROUTE_GERAETE,
	ROUTE_HAUSVERWALTUNG,
	ROUTE_HEIZKOSTENABRECHNUNG,
	ROUTE_HEIZKOSTENABRECHNUNG_PRUEFEN,
	ROUTE_HKVO_LEITFADEN,
	ROUTE_MESSDIENSTWECHSEL,
	ROUTE_PRIVATE_VERMIETER,
	ROUTE_SCHNITTSTELLEN,
	ROUTE_UPGRADE_NOW,
} from "$lib/routes";
import { BLOG_FAQS } from "$lib/server/blogFaqs";
import type { FAQItemType } from "$lib/types";

/** A page of the site a post leads to. */
export type BlogOffer = { label: string; href: string };

/**
 * The posts by topic, each in one topic of at least four. A post recommends
 * the next ones of its topic, so every post is linked from three others.
 */
const TOPICS: { offer: BlogOffer; faq: FAQItemType[]; uids: string[] }[] = [
	{
		offer: { label: "Eichfristen berechnen", href: ROUTE_FRISTENRECHNER },
		faq: BLOG_FAQS.eichfristen,
		uids: [
			"eichfristen",
			"eichfristen-wasserzaehler",
			"eichfrist-waermemengenzaehler",
			"eichfristen-stromzaehler",
			"mess--und-eichgesetz-einfach-erklaert",
			"zaehlerwechsel",
			"kaltwasserzaehler-austausch",
		],
	},
	{
		offer: { label: "Zähler auf Funk umrüsten", href: ROUTE_UPGRADE_NOW },
		faq: BLOG_FAQS.funk,
		uids: [
			"fernablesbare-zaehler-pflicht",
			"funkzaehler-wasser-pflicht",
			"funkzaehler-wasser-kosten",
			"funkzaehler-nachruesten",
			"wasserzaehler-fernablesung-nachruesten",
			"fernablesbare-zaehler-kosten",
			"funkablesung",
			"funkzaehler-heizung-gesundheitsschaedlich",
			"mieter-wehrt-sich-gegen-funkablesung",
		],
	},
	{
		offer: { label: "Schnittstellen ansehen", href: ROUTE_SCHNITTSTELLEN },
		faq: BLOG_FAQS.schnittstellen,
		uids: [
			"stromzaehler-fernablesung",
			"submetering-stromzaehler",
			"wireless-m-bus",
			"gateway",
			"api-schnittstelle-hausverwaltung",
		],
	},
	{
		offer: {
			label: "Leitfaden zur Heizkostenverordnung",
			href: ROUTE_HKVO_LEITFADEN,
		},
		faq: BLOG_FAQS.heizkostenverordnung,
		uids: [
			"heizkostenverordnung-aktuelle-fassung-pdf",
			"heizkostenverordnung-ausnahmen",
			"digitale-verbrauchsinformation",
			"unterjaehrige-verbrauchsinformation-ausnahmen",
			"verbrauchserfassung",
		],
	},
	{
		offer: {
			label: "Heizkostenabrechnung mit Heidi",
			href: ROUTE_HEIZKOSTENABRECHNUNG,
		},
		faq: BLOG_FAQS.heizkostenabrechnung,
		uids: [
			"heizkostenabrechnung-3070-beispiel",
			"heizkostenabrechnung-3070-oder-5050-was-ist-besser",
			"heizkostenabrechnung-nach-qm-zulaessig",
			"heizkostenabrechnung-ohne-zaehler-zulaessig",
			"heizkostenabrechnung-waermepumpe-mieter",
			"heizkostenabrechnung-waermepumpe-muster",
			"muster-heizkostenabrechnung-mit-waermemengenzaehler",
			"heizkostenabrechnung-vorlage-excel",
			"heizkostenabrechnung-formel",
			"heizkostenabrechnung-pruefen",
			"heizkostenabrechnung-firma",
		],
	},
	{
		offer: { label: "Funkzähler ansehen", href: ROUTE_GERAETE },
		faq: BLOG_FAQS.heizkostenverteiler,
		uids: [
			"heizkostenverteiler-montage",
			"heizkostenverteiler-manipulieren",
			"heizkostenverteiler-austauschpflicht",
			"heizkostenverteiler-ablesen",
			"elektronische-heizkostenverteiler-nachteile",
			"heizkostenverteiler-mieten",
		],
	},
	{
		offer: { label: "Funkzähler ansehen", href: ROUTE_GERAETE },
		faq: BLOG_FAQS.waermezaehler,
		uids: [
			"waermemengenzaehler-ablesen-umrechnen",
			"umrechnung-mwh-in-kwh-waermemengenzaehler",
			"formel-berechnung-waermemengenzaehler",
			"waermemengenzaehler-pflicht-ausnahmen",
			"waermemengenzaehler-mehrfamilienhaus",
			"waermemengenzaehler-warmwasser",
		],
	},
	{
		offer: { label: "Funkzähler ansehen", href: ROUTE_GERAETE },
		faq: BLOG_FAQS.wasserzaehler,
		uids: [
			"warmwasserzaehler-pflicht-ausnahmen",
			"warmwasserzaehler-wohnung",
			"warmwasserzaehler-kaltwasserzaehler-unterschied",
			"kaltwasserzaehler-ablesen",
		],
	},
	{
		offer: {
			label: "Heidi für private Vermieter",
			href: ROUTE_PRIVATE_VERMIETER,
		},
		faq: BLOG_FAQS.umlage,
		uids: [
			"miete-warmwasserzaehler-umlagefaehig",
			"miete-kaltwasserzaehler-umlagefaehig",
			"wartung-rauchwarnmelder-umlagefaehig",
			"rauchwarnmelder-pflicht",
		],
	},
	{
		offer: {
			label: "Heizkostenabrechnung prüfen",
			href: ROUTE_HEIZKOSTENABRECHNUNG_PRUEFEN,
		},
		faq: BLOG_FAQS.betriebskosten,
		uids: [
			"betriebskostenabrechnung-jobcenter-nicht-eingereicht",
			"betriebskostenabrechnung-bei-eigentuemerwechsel-innenverhaeltnis",
			"formloser-widerspruch-betriebskostenabrechnung",
			"betriebskostenabrechnung-steuererklaerung-mieter",
			"betriebskostenabrechnung-steuererklaerung",
			"betriebskostenabrechnung-vorlage",
			"betriebskostenabrechnung-frist",
			"betriebskostenabrechnung-pruefen-lassen",
			"betriebskostenabrechnung-nachzahlung",
		],
	},
	{
		offer: { label: "Messdienst wechseln", href: ROUTE_MESSDIENSTWECHSEL },
		faq: BLOG_FAQS.messdienst,
		uids: [
			"ablesedienst-in-der-naehe",
			"messdienst",
			"messdienstleister-wechseln",
			"messdienstleister-heidi-systems",
		],
	},
	{
		offer: { label: "Heidi für Hausverwaltungen", href: ROUTE_HAUSVERWALTUNG },
		faq: BLOG_FAQS.hausverwaltung,
		uids: [
			"kuendigung-hausverwaltung-neues-gesetz",
			"belegprufung-weg-hausverwaltung",
			"weg-hausverwaltung-pflicht",
			"software-weg-hausverwaltung",
			"preisliste-hausverwaltung-pdf",
			"hausverwaltung-kaufen",
			"hausverwaltung-gruenden",
			"hausverwaltung-aufgaben",
			"weg-hausverwaltung-excel",
			"weg-hausverwaltung-wechseln",
		],
	},
];

/** The posts to recommend below `uid`, and its offer; null without a topic. */
export function relatedTo(
	uid: string,
	limit = 3,
): { uids: string[]; offer: BlogOffer } | null {
	const topic = TOPICS.find(({ uids }) => uids.includes(uid));
	if (!topic) return null;
	const at = topic.uids.indexOf(uid);
	const following = [...topic.uids.slice(at + 1), ...topic.uids.slice(0, at)];
	return { uids: following.slice(0, limit), offer: topic.offer };
}

/** The questions of the topic of `uid`; those on radio meters without a topic. */
export function faqFor(uid: string): FAQItemType[] {
	return TOPICS.find(({ uids }) => uids.includes(uid))?.faq ?? BLOG_FAQS.funk;
}

export const TOPIC_UIDS = TOPICS.flatMap(({ uids }) => uids);
