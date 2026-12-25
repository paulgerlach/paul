/**
 * Blog posts merged into another page on 2026-12-25: target path to the UIDs
 * it replaces. They redirect (redirects.ts) and stay out of the blog lists and
 * the sitemap (blog.ts), but remain published in Prismic, so removing a UID
 * here brings its page back.
 */
const MERGED_POSTS: Record<string, string[]> = {
	"/blog/ablesedienst-in-der-naehe": [
		"ablesedienst",
		"ablesedienst-heizung",
		"regionaler-messdienst",
	],
	"/blog/api-schnittstelle-hausverwaltung": [
		"schnittstelle",
		"systemintegration",
	],
	"/blog/betriebskostenabrechnung-frist": [
		"abrechnungspflicht",
		"betriebskostenabrechnung-2024-frist",
		"betriebskostenabrechnung-fristen",
	],
	"/blog/betriebskostenabrechnung-jobcenter-nicht-eingereicht": [
		"betriebskostenabrechnung-jobcenter",
	],
	"/blog/betriebskostenabrechnung-pruefen-lassen": [
		"betriebskostenabrechnung-pruefen",
	],
	"/blog/betriebskostenabrechnung-vorlage": [
		"betriebs-und-heizkostenabrechnung",
		"betriebskostenabrechnung",
		"betriebskostenabrechnung-beispiel",
		"betriebskostenabrechnung-erstellen",
		"betriebskostenabrechnung-was-ist-das",
		"was-ist-eine-betriebskostenabrechnung",
	],
	"/blog/digitale-verbrauchsinformation": [
		"monatliche-verbrauchsinformation",
		"unterjaehrige-verbrauchsinformation",
		"unterjaehrige-verbrauchsinformation-ausnahmen",
		"unterjaehrige-verbrauchsinformation-pflicht",
		"uvi-loesung",
		"uvi-unterjaehrige-verbrauchsinformation",
	],
	"/blog/eichfrist-waermemengenzaehler": ["eichfristen-warmemengenzaehler"],
	"/blog/eichfristen-wasserzaehler": [
		"eichfrist-kaltwasserzaehler",
		"kaltwasserzaehler-eichfrist",
		"kaltwasserzaehler-geeicht",
		"kaltwasserzaehler-geeicht-2024",
		"warmwasserzaehler-eichfrist",
	],
	"/blog/fernablesbare-zaehler-kosten": [
		"funkzaehler-angebot",
		"funkzaehler-mieten",
		"zaehler-umruestung-kosten",
	],
	"/blog/fernablesbare-zaehler-pflicht": [
		"fernablesbare-zaehler",
		"fernablesbare-zaehler-pflicht-2026",
		"fernablesbare-zaehler-pflicht-2027",
		"fernablesung-heizung-ab-wann-pflicht",
		"fernablesung-heizung-pflicht",
		"fernablesung-pflicht",
		"funkablesung-pflicht",
		"funkzaehler-pflicht",
		"funkzaehler-pflicht-2027",
		"funkzaehler-pflicht-ab-wann",
		"gas-funkzaehler-marktredwitz",
		"heizkostenverordnung-fernablesbare-zaehler",
		"heizkostenverordnung-funkzaehler",
		"hkvo-umruestung",
		"messgeraete-nachruestpflicht-2026",
		"pflicht-funkzaehler",
		"zaehler-austausch-pflicht-2026",
		"zaehler-umruesten-2026",
	],
	"/blog/formloser-widerspruch-betriebskostenabrechnung": [
		"betriebskostenabrechnung-widerspruch",
		"widerspruch-betriebskostenabrechnung",
	],
	"/blog/funkablesung": [
		"fernablesung-heizung",
		"fernablesung-heizung-fehler",
		"funkablesung-heizkostenverteiler",
		"funkablesung-heizung",
		"funkzaehler",
		"funkzaehler-heizung",
		"heidi-systems-funkablesung",
		"heizung-fernablesung",
		"verbrauchsdatenerfassung-per-fernauslesung",
	],
	"/blog/funkzaehler-nachruesten": [
		"fernablesbare-zaehler-nachruesten",
		"fernablesbare-zaehler-umruesten",
		"funkzaehler-einbauen-lassen",
		"funkzaehler-hausverwaltung",
		"funkzaehler-mehrfamilienhaus",
		"messdienst-umruestung",
		"messdienstleister-umruestung",
		"messgeraete-fernablesbar-nachruesten",
		"waermemengenzaehler-umruesten",
		"zaehler-auf-funk-umruesten",
		"zaehler-nachruesten-mehrfamilienhaus",
		"zaehler-umruesten",
		"zaehler-umruestung-hausverwaltung",
		"zaehler-umruestung-weg",
	],
	"/blog/funkzaehler-wasser-pflicht": [
		"fernablesung-wasserzaehler",
		"funkablesung-wasser",
		"funkzaehler-wasser",
		"warmwasserzaehler-digital",
		"warmwasserzaehler-funk",
		"wasserzaehler-fernablesung",
		"wasserzaehler-fernablesung-nachruesten",
		"wasserzaehler-fernablesung-pflicht",
		"wasserzaehler-mit-fernablesung",
	],
	"/blog/gateway": ["smart-meter-gateway"],
	"/blog/hausverwaltung-aufgaben": ["hausverwaltung"],
	"/blog/heizkostenabrechnung-firma": [
		"abrechnungsdienstleister",
		"abrechnungsservice",
		"automatisierte-abrechnung",
		"digitale-abrechnung",
		"heizkostenabrechnung-anbieter",
		"heizkostenabrechnung-messdienst-kosten",
		"messdienst-heizkosten",
	],
	"/blog/heizkostenabrechnung-ohne-zaehler-zulaessig": [
		"heizkostenabrechnung-ohne-verbrauchserfassung",
	],
	"/blog/heizkostenabrechnung-pruefen": [
		"heizkostenabrechnung",
		"heizkostenabrechnung-2024",
		"heizkostenabrechnung-verstehen",
	],
	"/blog/heizkostenabrechnung-vorlage-excel": [
		"heizkostenabrechnung-beispiel",
		"heizkostenabrechnung-muster-pdf",
		"vermieter-heizkostenabrechnung-muster",
	],
	"/blog/heizkostenabrechnung-waermepumpe-mieter": [
		"heizkostenabrechnung-waermepumpe-mehrfamilienhaus",
	],
	"/blog/heizkostenverordnung-aktuelle-fassung-pdf": [
		"heizkostenverordnung",
		"heizkostenverordnung-2023",
		"heizkostenverordnung-2024",
		"heizkostenverordnung-2024-pdf",
		"heizkostenverordnung-9",
		"heizkostenverordnung-abrechnung",
		"heizkostenverordnung-neueste-fassung",
	],
	"/blog/heizkostenverteiler-ablesen": [
		"elektronische-heizkostenverteiler",
		"heizkostenverteiler",
		"was-ist-ein-heizkostenverteiler",
	],
	"/blog/heizkostenverteiler-austauschpflicht": [
		"heizkostenverteiler-auf-funk-umruesten",
		"heizkostenverteiler-austausch-kosten",
		"heizkostenverteiler-austauschen",
		"heizkostenverteiler-funk-pflicht",
		"heizkostenverteiler-mehrfamilienhaus-umruesten",
		"heizkostenverteiler-umruesten",
	],
	"/blog/heizkostenverteiler-mieten": ["heizkostenverteiler-in-der-naehe"],
	"/blog/kaltwasserzaehler-ablesen": [
		"kaltwasserzaehler",
		"kaltwasserzaehler-34-zoll",
		"kaltwasserzaehler-nummer",
		"kaltwasserzaehler-wohnung",
	],
	"/blog/kaltwasserzaehler-austausch": ["austausch-warmwasserzaehler"],
	"/blog/mess--und-eichgesetz-einfach-erklaert": ["mess-und-eichgesetz"],
	"/blog/messdienst": [
		"messdienst-hausverwaltung",
		"messdienst-weg",
		"messdienstanbieter",
		"messdienstleister",
		"messdienstleister-angebot",
		"messdienstleister-hausverwaltung",
		"zielgruppe-hausverwaltung--weg",
	],
	"/blog/messdienstleister-heidi-systems": [
		"ablesedienst-heidi-systems",
		"abrechnungsdienstleister-heidi-systems",
		"abrechnungsservice-heidi-systems",
		"messdienstanbieter-heidi-systems",
	],
	"/blog/messdienstleister-wechseln": [
		"messdienst-anbieterwechsel",
		"messdienstleister-wechseln-zu-heidi-systems",
		"unabhaengiger-messdienst",
	],
	"/blog/miete-kaltwasserzaehler-umlagefaehig": [
		"miete-kaltwasserzaehler-kosten",
		"miete-kaltwasserzaehler-verteilerschluessel",
	],
	"/blog/miete-warmwasserzaehler-umlagefaehig": [
		"verbrauchserfassung-heizung-umlagefaehig",
	],
	"/blog/muster-heizkostenabrechnung-mit-waermemengenzaehler": [
		"waermemengenzaehler-heizung-abrechnung",
	],
	"/blog/preisliste-hausverwaltung-pdf": [
		"hausverwaltung-kosten",
		"kosten-hausverwaltung",
		"weg-hausverwaltung-kosten",
	],
	"/blog/rauchwarnmelder-pflicht": [
		"rauchwarnmelder",
		"rauchwarnmelder-ei650",
		"rauchwarnmelder-in-der-naehe",
		"rauchwarnmelder-service",
		"rauchwarnmelder-test",
	],
	"/blog/software-weg-hausverwaltung": [
		"hausverwaltung-software",
		"weg-hausverwaltung-software",
	],
	"/blog/stromzaehler-fernablesung": ["funkzaehler-strom"],
	"/blog/verbrauchserfassung": ["messwerte", "verbrauchsdatenerfassung"],
	"/blog/waermemengenzaehler-ablesen-umrechnen": [
		"waermemengenzaehler-ablesen",
	],
	"/blog/waermemengenzaehler-mehrfamilienhaus": [
		"waermemengenzaehler",
		"waermemengenzaehler-1-zoll",
		"waermemengenzaehler-einbau",
		"waermemengenzaehler-heizkoerper",
		"waermemengenzaehler-heizung",
	],
	"/blog/waermemengenzaehler-pflicht-ausnahmen": [
		"waermemengenzaehler-pflicht-mehrfamilienhaus",
	],
	"/blog/warmwasserzaehler-pflicht-ausnahmen": [
		"warm-und-kaltwasserzaehler",
		"warmwasserzaehler",
	],
	"/blog/warmwasserzaehler-wohnung": [
		"warmwasserzaehler-ablesen",
		"warmwasserzaehler-abrechnung",
	],
	"/blog/wartung-rauchwarnmelder-umlagefaehig": [
		"miete-rauchwarnmelder-umlagefaehig",
		"rauchwarnmelder-miete-umlagefaehig",
		"rauchwarnmelder-umlagefaehig",
	],
	"/blog/weg-hausverwaltung-pflicht": [
		"abkuerzung-weg-hausverwaltung",
		"weg-hausverwaltung",
		"weg-hausverwaltung-pflichten",
	],
	"/blog/weg-hausverwaltung-wechseln": [
		"hausverwaltung-berlin",
		"hausverwaltung-duesseldorf",
		"hausverwaltung-hamburg",
		"hausverwaltung-in-der-naehe",
		"hausverwaltung-koeln",
		"hausverwaltung-muenchen",
		"lippstaedter-hausverwaltung",
		"roseneck-weg-hausverwaltung",
		"roseneck-weg-hausverwaltung-berlin",
		"weg-hausverwaltung-berlin",
		"weg-hausverwaltung-hof",
		"weg-hausverwaltung-in-der-naehe",
		"weg-hausverwaltung-mannheim",
		"weg-hausverwaltung-muenchen",
		"weg-hausverwaltung-waehlen",
	],
	"/blog/wireless-m-bus": ["funktechnologie-oms-lorawan", "oms", "oms-5"],
	"/messdienst/augsburg": ["messdienst-augsburg"],
	"/messdienst/berlin": ["messdienst-berlin"],
	"/messdienst/hamburg": ["messdienst-hamburg"],
	"/messdienst/muenchen": ["messdienst-muenchen"],
};

/** Merged post's UID to the path that replaces it. */
export const MERGED_POST_TARGETS: ReadonlyMap<string, string> = new Map(
	Object.entries(MERGED_POSTS).flatMap(([to, uids]) =>
		uids.map((uid) => [uid, to] as const),
	),
);

/** True unless the post was merged into another page. */
export const isLivePost = ({ uid }: { uid: string | null }) =>
	!uid || !MERGED_POST_TARGETS.has(uid);
