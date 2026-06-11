import type { Project } from "@/lib/types";

/*
  Projects — larger commissions, collaborations and exhibitions.
  Mirrors the portfolio on the current site (StraatVizier, Aria, CPR 360, …).
  Each carries more context than a single work; the detail page reads the `body`.
*/

export const projects: Project[] = [
  {
    slug: "straatvizier",
    title: { nl: "StraatVizier", en: "StraatVizier" },
    year: 2024,
    role: { nl: "Concept, schilderwerk & lichtontwerp", en: "Concept, painting & light design" },
    summary: {
      nl: "Een lichtgevende interventie in de publieke ruimte die de straat in een ander licht zet.",
      en: "A luminous intervention in public space that casts the street in a different light.",
    },
    body: [
      {
        nl: "StraatVizier vertrekt vanuit de vraag hoe kleur en licht een alledaagse plek kunnen herladen. Door grote kleurvlakken op gevels en grond te projecteren, wordt de voorbijganger uitgenodigd om te vertragen en opnieuw te kijken.",
        en: "StraatVizier begins with the question of how colour and light can recharge an everyday place. By projecting large fields of colour onto façades and ground, the passer-by is invited to slow down and look again.",
      },
      {
        nl: "Het werk combineert geschilderde panelen met een lichtinstallatie die met het uur van de dag mee verandert. Overdag een schilderij, 's avonds een baken.",
        en: "The work combines painted panels with a light installation that shifts with the hour of the day. A painting by day, a beacon by night.",
      },
    ],
    palette: ["orange", "cobalt", "ochre"],
    image: "/works/straatvizier.jpg",
  },
  {
    slug: "aria",
    title: { nl: "Aria", en: "Aria" },
    year: 2023,
    role: { nl: "Schilderij-installatie", en: "Painting installation" },
    summary: {
      nl: "Een ademende reeks doeken die samen één doorlopend kleurgebaar vormen.",
      en: "A breathing series of canvases that together form one continuous gesture of colour.",
    },
    body: [
      {
        nl: "Aria is opgebouwd uit meerdere doeken die als een muzikale frase naast elkaar hangen. De kleur zwelt aan en ebt weg, als een aria zonder woorden.",
        en: "Aria is built from multiple canvases hung side by side like a musical phrase. The colour swells and recedes, like an aria without words.",
      },
    ],
    palette: ["blush", "plum", "petrol"],
    image: "/works/aria.jpg",
  },
  {
    slug: "cpr-360",
    title: { nl: "CPR 360", en: "CPR 360" },
    year: 2022,
    role: { nl: "Ruimtelijk ontwerp & beeld", en: "Spatial design & imagery" },
    summary: {
      nl: "Een immersieve omgeving waarin kleur de bezoeker volledig omsluit.",
      en: "An immersive environment in which colour fully surrounds the visitor.",
    },
    body: [
      {
        nl: "Vanuit een achtergrond in ruimtelijk ontwerp en architectuur onderzoekt CPR 360 hoe een ruimte volledig in kleur kan worden ondergedompeld, zodat de grens tussen wand, vloer en beeld vervaagt.",
        en: "Drawing on a background in spatial design and architecture, CPR 360 explores how a space can be fully submerged in colour, so the boundary between wall, floor and image dissolves.",
      },
    ],
    palette: ["petrol", "moss", "cobalt"],
    image: "/works/cpr-360.jpg",
  },
  {
    slug: "felt-it",
    title: { nl: "Felt It", en: "Felt It" },
    year: 2022,
    role: { nl: "Materiaalonderzoek & schilderwerk", en: "Material research & painting" },
    summary: {
      nl: "Een tactiele serie waarin textuur en emotie samenvallen.",
      en: "A tactile series where texture and emotion coincide.",
    },
    body: [
      {
        nl: "Felt It draait om het voelbare. Dikke, gelaagde verf bouwt een oppervlak dat je bijna kunt aanraken met je ogen. Emotie gestold in materie.",
        en: "Felt It is about the palpable. Thick, layered paint builds a surface you can almost touch with your eyes. Emotion set in matter.",
      },
    ],
    palette: ["terra", "ochre", "blush"],
    image: "/works/felt-it.jpg",
  },
  {
    slug: "the-colourful-chemical-sea-project",
    title: { nl: "The Colourful Chemical Sea", en: "The Colourful Chemical Sea" },
    year: 2021,
    role: { nl: "Reeks & expositie", en: "Series & exhibition" },
    summary: {
      nl: "Een tentoonstellingsreeks over kleur als vloeibaar, levend medium.",
      en: "An exhibition series about colour as a fluid, living medium.",
    },
    body: [
      {
        nl: "Een reeks grote doeken waarin kleur als getij beweegt. Getoond als een aaneengesloten zee die de bezoeker meeneemt van de ene golf naar de volgende.",
        en: "A series of large canvases in which colour moves like a tide. Shown as a continuous sea that carries the visitor from one wave to the next.",
      },
    ],
    palette: ["cobalt", "petrol", "moss"],
    image: "/works/the-colourful-chemical-sea-project.jpg",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
