import type { FAQItemType } from "$lib/types";

/** The questions below a post, by the topic it belongs to (blogTopics.ts). */
export const BLOG_FAQS = {
	eichfristen: [
		{
			question: "Wie lange sind Wasserzähler und Wärmezähler geeicht?",
			answer:
				"Beide sind sechs Jahre geeicht. Die Frist endet am 31. Dezember des letzten Jahres.",
		},
		{
			question: "Haben Heizkostenverteiler eine Eichfrist?",
			answer:
				"Nein. Heizkostenverteiler sind keine geeichten Messgeräte. In der Praxis bestimmt die Batterie, wann ein Austausch nötig ist.",
		},
		{
			question: "Was passiert, wenn die Eichfrist abgelaufen ist?",
			answer:
				"Der Zähler darf dann nicht mehr für die Abrechnung verwendet werden (§ 37 MessEG). Außerdem droht ein Bußgeld.",
		},
		{
			question: "Wer kümmert sich um den Austausch?",
			answer:
				"Bei Wasser- und Wärmezählern in den Wohnungen ist der Eigentümer zuständig, meist über die Hausverwaltung oder den Messdienst.",
		},
	],
	funk: [
		{
			question: "Müssen ältere Zähler auf Funk umgerüstet werden?",
			answer:
				"Ja. Geräte für Heizung und Warmwasser müssen in der Regel fernablesbar sein (§ 5 HeizkostenV). Stichtag für ältere Geräte ist der 31. Dezember 2026. Danach dürfen Mieter um 3 % kürzen, solange die Fernablesung fehlt.",
		},
		{
			question: "Gilt die Pflicht auch für Kaltwasserzähler?",
			answer:
				"Nein. Die Heizkostenverordnung betrifft nur Heizung und Warmwasser. Mit Funk entfällt aber auch beim Kaltwasser der Ablesetermin in der Wohnung.",
		},
		{
			question: "Was passiert, wenn nicht umgerüstet wird?",
			answer:
				"Fehlen vorgeschriebene fernablesbare Geräte, dürfen Nutzer ihren Anteil an den Heizkosten um 3 Prozent kürzen (§ 12 HeizkostenV).",
		},
		{
			question: "Was kostet die Umrüstung mit Heidi Systems?",
			answer:
				"Das hängt von der Zahl der Geräte und den gewünschten Leistungen ab. Sie zahlen einen monatlichen Preis je Gerät und, wenn gewünscht, einen Preis je Wohnung für die Abrechnung. Den Einbau übernimmt Heidi Systems.",
		},
	],
	schnittstellen: [
		{
			question: "Was macht ein Gateway?",
			answer:
				"Es empfängt die Funksignale der Zähler im Gebäude und überträgt die Werte verschlüsselt weiter. Niemand muss dafür in die Wohnung.",
		},
		{
			question: "Was ist Wireless M-Bus?",
			answer:
				"Ein europäischer Funkstandard für Verbrauchszähler. Er sorgt dafür, dass Zähler verschiedener Hersteller ausgelesen werden können.",
		},
		{
			question:
				"Brauchen neue Zähler einen Anschluss an das Smart-Meter-Gateway?",
			answer:
				"Fernablesbare Geräte für Heizung und Warmwasser, die seit dem 1. Dezember 2022 eingebaut werden, müssen daran angebunden werden können (§ 5 HeizkostenV).",
		},
		{
			question: "Liest Heidi Systems auch Zähler anderer Hersteller aus?",
			answer:
				"Ja, wenn die Zähler funkfähig sind. Vorhandene Geräte können dann oft weiter genutzt werden.",
		},
	],
	heizkostenverordnung: [
		{
			question: "Für welche Gebäude gilt die Heizkostenverordnung?",
			answer:
				"Für Gebäude mit zentraler Heizung oder zentralem Warmwasser und mehreren Nutzern. Das gilt für Mietshäuser, Gewerbe und Eigentümergemeinschaften.",
		},
		{
			question: "Wie viel muss nach Verbrauch abgerechnet werden?",
			answer:
				"Mindestens 50 und höchstens 70 Prozent der Kosten. Der Rest wird nach Fläche oder umbautem Raum verteilt (§§ 7 und 8 HeizkostenV).",
		},
		{
			question: "Wann müssen Mieter monatlich informiert werden?",
			answer:
				"Sobald fernablesbare Geräte eingebaut sind. Dann steht ihnen jeden Monat eine Information über ihren Verbrauch zu (§ 6a HeizkostenV).",
		},
		{
			question: "Wann dürfen Mieter die Heizkosten kürzen?",
			answer:
				"Um 15 Prozent, wenn nicht nach Verbrauch abgerechnet wird. Um jeweils 3 Prozent, wenn vorgeschriebene Funkgeräte oder die monatliche Information fehlen (§ 12 HeizkostenV).",
		},
	],
	heizkostenabrechnung: [
		{
			question: "Bis wann muss die Heizkostenabrechnung da sein?",
			answer:
				"Spätestens zwölf Monate nach Ende des Abrechnungszeitraums. Danach sind Nachforderungen in der Regel ausgeschlossen (§ 556 Abs. 3 BGB).",
		},
		{
			question: "Wie werden die Heizkosten verteilt?",
			answer:
				"50 bis 70 Prozent nach gemessenem Verbrauch, der Rest nach Fläche oder umbautem Raum (§ 7 HeizkostenV).",
		},
		{
			question: "Gilt das auch für Wärmepumpen?",
			answer:
				"Ja. Seit Oktober 2024 gilt die Heizkostenverordnung auch für zentrale Wärmepumpen.",
		},
		{
			question: "Übernimmt Heidi Systems die ganze Abrechnung?",
			answer:
				"Ja. Wir erfassen die Verbräuche per Funk und erstellen daraus die Heizkostenabrechnung für jede Wohnung.",
		},
	],
	heizkostenverteiler: [
		{
			question: "Messen Heizkostenverteiler Kilowattstunden?",
			answer:
				"Nein. Sie zeigen Einheiten an. Damit wird berechnet, welchen Anteil eine Wohnung am Verbrauch des Hauses hat.",
		},
		{
			question: "Müssen Heizkostenverteiler funken?",
			answer:
				"In der Regel ja. Für ältere Geräte ohne Funk gilt der Stichtag 31. Dezember 2026 (§ 5 HeizkostenV). Wer ihn nicht einhält, sollte die Umrüstung sofort beauftragen.",
		},
		{
			question: "Darf ein Mieter den Einbau verweigern?",
			answer:
				"Nein. Nutzer müssen den Einbau der Geräte dulden (§ 4 Abs. 2 HeizkostenV). Der Termin muss aber rechtzeitig angekündigt werden.",
		},
		{
			question: "Wie oft muss man Heizkostenverteiler tauschen?",
			answer:
				"Eine gesetzliche Frist gibt es nicht. Elektronische Geräte halten meist rund zehn Jahre, dann ist die Batterie leer.",
		},
	],
	waermezaehler: [
		{
			question: "Was ist der Unterschied zum Heizkostenverteiler?",
			answer:
				"Ein Wärmemengenzähler misst die Wärme direkt in Kilowattstunden. Ein Heizkostenverteiler zeigt nur Anteile am Verbrauch des Hauses.",
		},
		{
			question: "Wie lange ist ein Wärmemengenzähler geeicht?",
			answer:
				"Sechs Jahre. Danach muss er ausgetauscht oder neu geeicht werden.",
		},
		{
			question: "Wie rechnet man MWh in kWh um?",
			answer:
				"Multiplizieren Sie den Wert mit 1.000. Aus 2,5 MWh werden 2.500 kWh.",
		},
		{
			question: "Wann ist ein Wärmemengenzähler Pflicht?",
			answer:
				"In der Regel dann, wenn eine Anlage Heizung und Warmwasser gemeinsam versorgt. Die Wärme für das Warmwasser muss dann gemessen werden (§ 9 HeizkostenV).",
		},
	],
	wasserzaehler: [
		{
			question: "Sind Warmwasserzähler in jeder Wohnung Pflicht?",
			answer:
				"Ja, wenn mehrere Wohnungen zentral mit Warmwasser versorgt werden. Ausnahmen nennt § 11 der Heizkostenverordnung.",
		},
		{
			question: "Sind Kaltwasserzähler in jeder Wohnung Pflicht?",
			answer:
				"In Neubauten meistens ja. Das regeln die Bauordnungen der Bundesländer, für ältere Gebäude gelten unterschiedliche Vorgaben.",
		},
		{
			question: "Wie lange sind Wasserzähler geeicht?",
			answer: "Sechs Jahre, egal ob für Kaltwasser oder Warmwasser.",
		},
		{
			question:
				"Warum passt die Summe der Wohnungszähler nicht zum Hauptzähler?",
			answer:
				"Kleine Abweichungen sind normal, weil jeder Zähler etwas anders misst. Dazu kommt oft Wasser für Garten, Reinigung oder Waschküche.",
		},
	],
	umlage: [
		{
			question: "Darf die Miete für Rauchwarnmelder umgelegt werden?",
			answer:
				"Nein. Das hat der Bundesgerichtshof am 11. Mai 2022 entschieden (VIII ZR 379/20).",
		},
		{
			question: "Und die Wartung der Rauchwarnmelder?",
			answer:
				"Ja, wenn der Mietvertrag diese Kosten als sonstige Betriebskosten nennt (§ 2 Nr. 17 BetrKV).",
		},
		{
			question: "Darf die Miete für Wasser- und Wärmezähler umgelegt werden?",
			answer:
				"In der Regel ja. Bei Geräten für Heizung und Warmwasser müssen die Nutzer vorher über die Kosten informiert werden (§ 4 Abs. 2 HeizkostenV).",
		},
		{
			question: "Darf der Kaufpreis von Zählern umgelegt werden?",
			answer: "Nein. Anschaffungskosten sind keine laufenden Betriebskosten.",
		},
	],
	betriebskosten: [
		{
			question: "Bis wann muss die Betriebskostenabrechnung da sein?",
			answer:
				"Spätestens zwölf Monate nach Ende des Abrechnungszeitraums. Danach sind Nachforderungen in der Regel ausgeschlossen (§ 556 Abs. 3 BGB).",
		},
		{
			question: "Wie lange kann ich der Abrechnung widersprechen?",
			answer:
				"Zwölf Monate, nachdem Sie die Abrechnung erhalten haben (§ 556 Abs. 3 BGB).",
		},
		{
			question: "Darf ich die Belege sehen?",
			answer:
				"Ja. Mieter dürfen die Rechnungen einsehen, auf denen die Abrechnung beruht. Der Vermieter darf sie auch elektronisch bereitstellen.",
		},
		{
			question: "Wie prüfe ich den Teil mit den Heizkosten?",
			answer:
				"Prüfen Sie Zeitraum, Wohnfläche, Zählerstände und Verteilung. 50 bis 70 Prozent der Heizkosten müssen nach Verbrauch verteilt sein.",
		},
	],
	messdienst: [
		{
			question: "Was macht ein Messdienst?",
			answer:
				"Er stellt Zähler bereit, liest sie ab und erstellt die Heizkostenabrechnung. Oft übernimmt er auch die monatliche Verbrauchsinformation.",
		},
		{
			question: "Wann kann man den Messdienst wechseln?",
			answer:
				"Entscheidend sind Laufzeit und Kündigungsfrist des Vertrags. Am einfachsten ist der Wechsel zum Ende eines Abrechnungszeitraums.",
		},
		{
			question: "Müssen beim Wechsel alle Zähler getauscht werden?",
			answer:
				"Nicht immer. Funkfähige Zähler anderer Hersteller kann Heidi Systems auslesen. Gemietete Geräte gehören aber meist dem bisherigen Anbieter.",
		},
		{
			question: "Was kostet Heidi Systems?",
			answer:
				"Das hängt von der Zahl der Geräte und den gewünschten Leistungen ab. Sie zahlen einen monatlichen Preis je Gerät und, wenn gewünscht, einen Preis je Wohnung für die Abrechnung. Den Einbau übernimmt Heidi Systems.",
		},
	],
	hausverwaltung: [
		{
			question: "Kann eine WEG ihre Verwaltung jederzeit abberufen?",
			answer:
				"Ja, auch ohne wichtigen Grund. Der Vertrag endet dann spätestens sechs Monate nach der Abberufung (§ 26 Abs. 3 WEG).",
		},
		{
			question: "Wie lange darf ein Verwalter bestellt werden?",
			answer:
				"Höchstens fünf Jahre, bei der ersten Bestellung nach Begründung der Gemeinschaft höchstens drei Jahre (§ 26 Abs. 2 WEG).",
		},
		{
			question: "Wie früh muss zur Eigentümerversammlung eingeladen werden?",
			answer:
				"Mindestens drei Wochen vorher, außer es ist besonders dringend (§ 24 Abs. 4 WEG).",
		},
		{
			question: "Wobei hilft Heidi Systems Hausverwaltungen?",
			answer:
				"Wir bauen Funkzähler ein, lesen sie automatisch aus und erstellen die Heizkostenabrechnung. Ablesetermine in den Wohnungen entfallen.",
		},
	],
} satisfies Record<string, FAQItemType[]>;
