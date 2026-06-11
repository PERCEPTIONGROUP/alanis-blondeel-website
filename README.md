# Alanis Blondeel — website

Tweetalige (NL/EN) artist-website. Next.js 16 (App Router) · Tailwind v4 · Motion (Framer Motion) · gericht op hosting via Vercel.

## Lokaal draaien

```bash
npm run dev      # http://localhost:3000  (→ /nl)
npm run build    # productie-build
npm start        # productie preview
```

## Structuur

```
src/
  app/[locale]/        Alle pagina's (root layout zit hier; lang = nl|en)
    page.tsx           Home: hero-autoloop + uitgelicht werk-te-koop + secties
    paintings/         Schilderijen-galerij met serie-filter
    lichtvizier/       Lichtvizier-werk
    projecten/         Projectenlijst + projecten/[slug] detail
    werk/[slug]/       Werk-detail met "Interesse?"-knop → contact
    about/  contact/
  components/          Nav, HeroAutoloop, ColorField, WorkCard, ContactForm, …
  content/             ← HIER pas je inhoud aan (tot de CMS gekoppeld is)
    works.ts           Schilderijen & lichtvizier-werken (titel, reeks, prijs, …)
    projects.ts        Projecten
    site.ts            Naam, bio, contact, hero-woorden
  i18n/                Talen (config) + UI-teksten (dictionaries)
  proxy.ts             Taal-redirects (Next 16 "middleware")
```

## Inhoud aanpassen (voorlopig, zonder CMS)

- **Werk toevoegen/wijzigen:** bewerk `src/content/works.ts`. Elk werk heeft
  een NL- en EN-titel, reeks, jaar, techniek, formaat, prijs (`null` = op aanvraag),
  `forSale`, `featured` (verschijnt op de home), en een `palette` (kleuren).
- **Echte foto's:** zet beelden in `public/works/…` en vul `image: "/works/naam.jpg"`
  in bij het werk. Zolang `image` leeg is, toont de site een abstract kleurvlak
  (bewust, past bij de stijl).
- **Bio / contact:** `src/content/site.ts`.

## Kleuren (palet uit de schilderijen)

`orange · terra · ochre · petrol · cobalt · blush · plum · moss` — gedefinieerd in
`src/app/globals.css`. Pas daar tonen aan; `palette`-velden in de content verwijzen ernaar.

## Nog te doen

- **Sanity CMS** koppelen, zodat werken/prijzen/foto's via een dashboard beheerd
  worden (vereist eenmalig inloggen met een Sanity-account).
- Publiceren op **Vercel** en `alanisblondeel.com` koppelen.
