import type { Work } from "@/lib/types";

/*
  Works — paintings & lichtvizier pieces.
  Mirrors Alanis' real series. Photos live in /public/works and can be swapped
  freely; once the Sanity CMS is connected they move into the dashboard.
*/

export const works: Work[] = [
  {
    slug: "orange-monday-iv",
    title: { nl: "Orange Monday IV", en: "Orange Monday IV" },
    series: { nl: "Orange Monday", en: "Orange Monday" },
    category: "painting",
    year: 2024,
    medium: { nl: "Acryl en pigment op doek", en: "Acrylic and pigment on canvas" },
    dimensions: "60 × 80 cm",
    price: 310,
    forSale: true,
    featured: true,
    palette: ["orange", "ochre", "terra"],
    image: "/works/orange-monday-iv.jpg",
    description: {
      nl: "Een warm, opbouwend kleurveld dat de maandagochtend van zijn zwaarte ontdoet. Laag na laag tot het licht doorbreekt.",
      en: "A warm, building field of colour that lifts the weight off a Monday morning. Layer upon layer until the light breaks through.",
    },
  },
  {
    slug: "onder-de-lagen-i",
    title: { nl: "Onder de Lagen I", en: "Under the Layers I" },
    series: { nl: "Onder de Lagen", en: "Under the Layers" },
    category: "painting",
    year: 2023,
    medium: { nl: "Gemengde techniek op doek", en: "Mixed media on canvas" },
    dimensions: "150 × 200 cm",
    price: 2800,
    forSale: true,
    featured: true,
    palette: ["petrol", "cobalt", "blush"],
    image: "/works/onder-de-lagen-i.jpg",
    description: {
      nl: "Een grootformaat werk waarin emotie en herinnering onder het oppervlak schuilen. Achter elke laag ligt een verhaal.",
      en: "A large work where emotion and memory hide beneath the surface. Behind every layer lies a story.",
    },
  },
  {
    slug: "onder-de-lagen-ii",
    title: { nl: "Onder de Lagen II", en: "Under the Layers II" },
    series: { nl: "Onder de Lagen", en: "Under the Layers" },
    category: "painting",
    year: 2023,
    medium: { nl: "Gemengde techniek op doek", en: "Mixed media on canvas" },
    dimensions: "120 × 150 cm",
    price: 1900,
    forSale: true,
    featured: false,
    palette: ["plum", "blush", "ochre"],
    image: "/works/onder-de-lagen-ii.jpg",
    description: {
      nl: "Diepe tonen die langzaam openbreken naar licht. Een studie van wat we verbergen en wat we tonen.",
      en: "Deep tones that slowly open into light. A study of what we hide and what we show.",
    },
  },
  {
    slug: "color-dest-iv",
    title: { nl: "Color Dest. IV", en: "Color Dest. IV" },
    series: { nl: "Color Dest.", en: "Color Dest." },
    category: "painting",
    year: 2024,
    medium: { nl: "Acryl op paneel", en: "Acrylic on panel" },
    dimensions: "30 × 30 cm",
    price: 110,
    forSale: true,
    featured: false,
    palette: ["cobalt", "ochre", "orange"],
    image: "/works/color-dest-iv.jpg",
    description: {
      nl: "Klein van formaat, groot in kleur. Een bestemming zonder kaart, puur op gevoel.",
      en: "Small in scale, big in colour. A destination without a map, purely by feeling.",
    },
  },
  {
    slug: "the-colourful-chemical-sea",
    title: { nl: "The Colourful Chemical Sea", en: "The Colourful Chemical Sea" },
    series: { nl: "Onder de Lagen", en: "Under the Layers" },
    category: "painting",
    year: 2022,
    medium: { nl: "Pigment en hars op doek", en: "Pigment and resin on canvas" },
    dimensions: "100 × 140 cm",
    price: 1600,
    forSale: true,
    featured: false,
    palette: ["petrol", "moss", "cobalt"],
    image: "/works/the-colourful-chemical-sea.jpg",
    description: {
      nl: "Een golvend, bijna vloeibaar oppervlak waarin kleuren in elkaar overlopen als getij.",
      en: "An undulating, almost liquid surface where colours flow into one another like a tide.",
    },
  },
  {
    slug: "moi-meme",
    title: { nl: "Moi-Même", en: "Moi-Même" },
    series: { nl: "Onzichtbaar Zichtbaar", en: "Invisible Visible" },
    category: "painting",
    year: 2023,
    medium: { nl: "Acryl op doek", en: "Acrylic on canvas" },
    dimensions: "80 × 100 cm",
    price: 850,
    forSale: true,
    featured: false,
    palette: ["blush", "plum", "orange"],
    image: "/works/moi-meme.jpg",
    description: {
      nl: "Een zelfportret zonder gezicht, opgebouwd uit de kleuren van een stemming.",
      en: "A self-portrait without a face, built from the colours of a mood.",
    },
  },
  {
    slug: "keerlicht-i",
    title: { nl: "KeerLicht I", en: "KeerLicht I" },
    series: { nl: "KeerLicht", en: "KeerLicht" },
    category: "lichtvizier",
    year: 2024,
    medium: { nl: "Schilderij met licht, omkeerbaar", en: "Painting with light, reversible" },
    dimensions: "60 × 60 cm",
    price: 750,
    forSale: true,
    featured: true,
    palette: ["ochre", "petrol", "cobalt"],
    image: "/works/keerlicht-i.jpg",
    description: {
      nl: "Een omkeerbaar lichtschilderij dat van karakter verandert naargelang je het draait. Twee werken in één.",
      en: "A reversible light-painting that changes character depending on how you turn it. Two works in one.",
    },
  },
  {
    slug: "lichtvizier-custom",
    title: { nl: "LichtVizier (op maat)", en: "LichtVizier (custom)" },
    series: { nl: "LichtVizier", en: "LichtVizier" },
    category: "lichtvizier",
    year: 2024,
    medium: { nl: "Lichtinstallatie op maat", en: "Custom light installation" },
    dimensions: "Op maat",
    price: 750,
    forSale: true,
    featured: false,
    palette: ["cobalt", "orange", "ochre"],
    image: "/works/lichtvizier-custom.jpg",
    description: {
      nl: "Een lichtinstallatie op maat van jouw ruimte. Kleur die ademt met het uur van de dag.",
      en: "A light installation tailored to your space. Colour that breathes with the hour of the day.",
    },
  },
  {
    slug: "onzichtbaar-zichtbaar-i",
    title: { nl: "Onzichtbaar Zichtbaar I", en: "Invisible Visible I" },
    series: { nl: "Onzichtbaar Zichtbaar", en: "Invisible Visible" },
    category: "lichtvizier",
    year: 2023,
    medium: { nl: "Schilderij met lichtelement", en: "Painting with light element" },
    dimensions: "90 × 120 cm",
    price: 1400,
    forSale: true,
    featured: false,
    palette: ["plum", "cobalt", "blush"],
    image: "/works/onzichtbaar-zichtbaar-i.jpg",
    description: {
      nl: "Wat overdag verborgen blijft, licht 's avonds op. Een werk dat twee levens leidt.",
      en: "What stays hidden by day lights up at night. A work that lives two lives.",
    },
  },
];

export const featuredWorks = works.filter((w) => w.featured);
export const paintings = works.filter((w) => w.category === "painting");
export const lichtvizierWorks = works.filter((w) => w.category === "lichtvizier");
export const forSaleWorks = works.filter((w) => w.forSale);

export function getWork(slug: string): Work | undefined {
  return works.find((w) => w.slug === slug);
}
