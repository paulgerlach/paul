/**
 * Customer logos of the landing pages' logo strip. Every landing page uses
 * them, each in its own order (the city designs shuffle them).
 */
import type { ImageAsset } from "$lib/components/Basic/Image/types";
import berlin from "$lib/assets/landing/logos/berlin.png?enhanced";
import bundesbank from "$lib/assets/landing/logos/bundesbank.png?enhanced";
import lhm from "$lib/assets/landing/logos/lhm.png?enhanced";
import harte from "$lib/assets/landing/logos/harte.png?enhanced";
import ligbau from "$lib/assets/landing/logos/ligbau.png?enhanced";
import quarterback from "$lib/assets/landing/logos/quarterback.png?enhanced";
import niesen from "$lib/assets/landing/logos/niesen.png?enhanced";
import reltix from "$lib/assets/landing/logos/reltix.png?enhanced";
import treureal from "$lib/assets/landing/logos/treureal.png?enhanced";
import schleicher from "$lib/assets/landing/logos/schleicher.png?enhanced";
import vitec from "$lib/assets/landing/logos/vitec.png?enhanced";
import wagner from "$lib/assets/landing/logos/wagner.png?enhanced";
import werne from "$lib/assets/landing/logos/werne.png?enhanced";

export type CustomerLogo = {
	src: ImageAsset;
	alt: string;
	/** Display height in px, chosen in the design to balance the logos optically. */
	h: number;
};

export const customerLogos = {
	berlin: { src: berlin, alt: "Berlin", h: 43.7 },
	treureal: { src: treureal, alt: "Treureal", h: 44 },
	harte: { src: harte, alt: "Harte Hausverwaltung", h: 42.4 },
	quarterback: { src: quarterback, alt: "Quarterback", h: 10 },
	bundesbank: { src: bundesbank, alt: "Deutsche Bundesbank", h: 46 },
	schleicher: { src: schleicher, alt: "Schleicher", h: 52.0 },
	vitec: { src: vitec, alt: "Vitec", h: 44.2 },
	wagner: { src: wagner, alt: "Wagner", h: 32.2 },
	werne: { src: werne, alt: "Werne Immobilien", h: 45.6 },
	reltix: { src: reltix, alt: "reltix", h: 40 },
	niesen: { src: niesen, alt: "Niesen", h: 52.0 },
	ligbau: { src: ligbau, alt: "LIGBau", h: 44 },
	/** Only on the München page, in place of "Berlin". */
	lhm: { src: lhm, alt: "Landeshauptstadt München", h: 40 },
} satisfies Record<string, CustomerLogo>;

export type LogoKey = keyof typeof customerLogos;

/** The order of the /messdienst-wechseln design, also Berlin's. */
export const DEFAULT_LOGO_ORDER: LogoKey[] = [
	"berlin",
	"treureal",
	"harte",
	"quarterback",
	"bundesbank",
	"schleicher",
	"vitec",
	"wagner",
	"werne",
	"reltix",
	"niesen",
	"ligbau",
];
