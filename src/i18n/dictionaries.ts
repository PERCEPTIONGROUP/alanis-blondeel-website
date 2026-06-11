import type { Locale } from "./config";

type Dict = {
  nav: {
    home: string;
    paintings: string;
    lichtvizier: string;
    projects: string;
    about: string;
    contact: string;
  };
  hero: {
    scroll: string;
    intro: string;
  };
  featured: {
    eyebrow: string;
    title: string;
    interested: string;
    viewAll: string;
  };
  common: {
    onRequest: string;
    forSale: string;
    series: string;
    year: string;
    medium: string;
    dimensions: string;
    price: string;
    backTo: string;
    selectedWork: string;
    allWork: string;
    inquire: string;
  };
  paintings: { title: string; intro: string; filterAll: string };
  lichtvizier: { title: string; intro: string };
  projects: { title: string; intro: string; role: string };
  about: { title: string; exhibitions: string };
  contact: {
    title: string;
    intro: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    send: string;
    or: string;
    follow: string;
  };
  footer: { rights: string; built: string };
};

const dictionaries: Record<Locale, Dict> = {
  nl: {
    nav: {
      home: "Start",
      paintings: "Schilderijen",
      lichtvizier: "Lichtvizier",
      projects: "Projecten",
      about: "Over",
      contact: "Contact",
    },
    hero: {
      scroll: "Scroll",
      intro: "Beeldend kunstenaar uit België. Kleur, licht en laag.",
    },
    featured: {
      eyebrow: "Te koop",
      title: "Beschikbaar werk",
      interested: "Interesse?",
      viewAll: "Bekijk alle werken",
    },
    common: {
      onRequest: "Prijs op aanvraag",
      forSale: "Te koop",
      series: "Reeks",
      year: "Jaar",
      medium: "Techniek",
      dimensions: "Formaat",
      price: "Prijs",
      backTo: "Terug naar",
      selectedWork: "Geselecteerd werk",
      allWork: "Alle werken",
      inquire: "Interesse? Stuur een bericht",
    },
    paintings: {
      title: "Schilderijen",
      intro: "Gelaagde kleurvlakken. Bekijk het werk per reeks.",
      filterAll: "Alles",
    },
    lichtvizier: {
      title: "Lichtvizier",
      intro: "Werk waar schilderij en licht samenvallen. Kleur die ademt met het uur van de dag.",
    },
    projects: {
      title: "Projecten",
      intro: "Grotere opdrachten, installaties en tentoonstellingen.",
      role: "Rol",
    },
    about: { title: "Over Alanis", exhibitions: "Exposities & beurzen" },
    contact: {
      title: "Contact",
      intro: "Interesse in een werk, een opdracht of gewoon een gesprek? Laat iets weten.",
      nameLabel: "Naam",
      emailLabel: "E-mail",
      messageLabel: "Bericht",
      send: "Verstuur",
      or: "of mail rechtstreeks",
      follow: "Volg het werk",
    },
    footer: { rights: "Alle rechten voorbehouden", built: "Studio" },
  },
  en: {
    nav: {
      home: "Home",
      paintings: "Paintings",
      lichtvizier: "Lichtvizier",
      projects: "Projects",
      about: "About",
      contact: "Contact",
    },
    hero: {
      scroll: "Scroll",
      intro: "Visual artist from Belgium. Colour, light and layer.",
    },
    featured: {
      eyebrow: "For sale",
      title: "Available work",
      interested: "Interested?",
      viewAll: "View all works",
    },
    common: {
      onRequest: "Price on request",
      forSale: "For sale",
      series: "Series",
      year: "Year",
      medium: "Medium",
      dimensions: "Dimensions",
      price: "Price",
      backTo: "Back to",
      selectedWork: "Selected work",
      allWork: "All works",
      inquire: "Interested? Send a message",
    },
    paintings: {
      title: "Paintings",
      intro: "Layered fields of colour. Explore the work by series.",
      filterAll: "All",
    },
    lichtvizier: {
      title: "Lichtvizier",
      intro: "Work where painting and light coincide. Colour that breathes with the hour of the day.",
    },
    projects: {
      title: "Projects",
      intro: "Larger commissions, installations and exhibitions.",
      role: "Role",
    },
    about: { title: "About Alanis", exhibitions: "Exhibitions & fairs" },
    contact: {
      title: "Contact",
      intro: "Interested in a work, a commission, or just a conversation? Get in touch.",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      send: "Send",
      or: "or email directly",
      follow: "Follow the work",
    },
    footer: { rights: "All rights reserved", built: "Studio" },
  },
};

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale];
}

export type Dictionary = Dict;
