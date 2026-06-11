import type { I18nText, PaintColor } from "@/lib/types";

/** Global site content: identity, bio, contact. Editable; later moves to the CMS. */

export const siteMeta = {
  name: "Alanis Blondeel",
  email: "alanisblondeel@hotmail.com",
  instagram: "blondeel_alanis.design",
  instagramUrl: "https://www.instagram.com/blondeel_alanis.design",
  location: { nl: "België", en: "Belgium" } as I18nText,
};

/** Where the work can be seen and bought in person. */
export const krak = {
  name: "KRAK Design",
  url: "https://www.krakdesign.be",
  address: "Bennesteeg 12, Gent",
  blurb: {
    nl: "Mijn schilderijen en lichtwerk zijn te zien en te koop bij KRAK Design in Gent.",
    en: "My paintings and light works are on view and for sale at KRAK Design in Ghent.",
  } as I18nText,
  label: { nl: "Te zien & te koop bij", en: "On view & for sale at" } as I18nText,
  more: { nl: "Meer info", en: "More info" } as I18nText,
};

export const tagline: I18nText = {
  nl: "Beeldend kunstenaar. Kleur, licht en laag.",
  en: "Visual artist. Colour, light and layer.",
};

/** Rotating words shown under the name in the hero (auto-loop). */
export const heroWords: I18nText[] = [
  { nl: "Kleur", en: "Colour" },
  { nl: "Licht", en: "Light" },
  { nl: "Laag", en: "Layer" },
  { nl: "Emotie", en: "Emotion" },
  { nl: "Herinnering", en: "Memory" },
];

/** Palettes used by the auto-looping hero panels (abstract colour fields). */
export const heroPalettes: PaintColor[][] = [
  ["orange", "ochre", "terra"],
  ["petrol", "cobalt", "blush"],
  ["plum", "blush", "ochre"],
  ["cobalt", "orange", "moss"],
];

export const statement: I18nText = {
  nl: "Achter elke laag schuilt een verhaal. Mijn werk brengt emotie, kleur en diepte in beeld, voorbij wat we aan de oppervlakte tonen.",
  en: "Behind every layer lies a story. My work brings emotion, colour and depth into view, beyond what we show on the surface.",
};

export const aboutBody: I18nText[] = [
  {
    nl: "Alanis Blondeel is een Belgische beeldend kunstenaar die onderzoekt wat onder de oppervlakte ligt: emoties, herinneringen en gedachten die moeilijk te verwoorden zijn maar alles bepalen wat we doen. Die diepte benadert ze niet via zwaarte, maar via kleur en levendigheid.",
    en: "Alanis Blondeel is a Belgian visual artist who explores what lies beneath the surface: emotions, memories and thoughts that are hard to put into words but shape everything we do. She approaches that depth not through heaviness, but through colour and vibrancy.",
  },
  {
    nl: "Een ervaring is uniek, maar iets unieks kan ook universeel zijn. Vanuit dat idee zoekt ze speels naar spanning in compositie, textuur, kleur en betekenislagen.",
    en: "An experience is unique, yet something unique can also be universal. From that idea she playfully seeks tension in composition, texture, colour and layers of meaning.",
  },
  {
    nl: "Ze maakt grote, kleurrijke schilderijen en ontwerpt lichtinstallaties die gevoel oproepen en uitnodigen om bewust naar ongemak te kijken, om zo nieuwe en positieve perspectieven te ontdekken. Met een achtergrond in productdesign, ruimtelijk ontwerp en architectuur communiceert haar werk met zijn omgeving en publiek.",
    en: "She makes large, colourful paintings and designs light installations that evoke feeling and invite a conscious look at discomfort, in order to discover new and positive perspectives. With a background in product design, spatial design and architecture, her work communicates with its surroundings and its audience.",
  },
  {
    nl: "“Elk werk, schilderij of lichtobject, nodigt je uit om opnieuw te kijken, te voelen wat onzichtbaar was, en stil te staan bij de lagen die ons vormen.”",
    en: "“Every work, painting or light object, invites you to look anew, to feel what was invisible, and to reflect on the layers that shape us.”",
  },
];

/** Selected exhibitions, fairs and expos. */
export const exhibitions = [
  { year: 2026, title: "LichtVizier (solo)", place: "Sint-Kristoffelkerk, Gent" },
  { year: 2026, title: "NockNock Art Fair", place: "Amsterdam, NL" },
  { year: 2026, title: "Discover(y), Art Cloud Gallery", place: "BE" },
  { year: 2026, title: "BADAFF", place: "Arsenaal Gentbrugge, BE" },
  { year: 2025, title: "Delorge Art Gallery", place: "Knokke, BE" },
  { year: 2025, title: "Nocturnae", place: "Brusselse metro, BE" },
  { year: 2025, title: "Playmarche", place: "Macerata, IT" },
  { year: 2025, title: "GANDA Kunstroute", place: "Gent, BE" },
  { year: 2025, title: "Urban Blue Expo", place: "Sint-Denijs-Westrem, BE" },
  { year: 2025, title: "PonyPlay Bookshop", place: "Antwerpen, BE" },
  { year: 2025, title: "Oude Bib Zuid", place: "Gent, BE" },
  { year: 2025, title: "De Kotroute", place: "Gent, BE" },
  { year: 2024, title: "FUSE Expo", place: "NDSM, Amsterdam, NL" },
  { year: 2024, title: "Spazio24 (solo)", place: "Gent, BE" },
  { year: 2024, title: "Uit de Steigers", place: "Utrecht, NL" },
];
