import Link from "next/link";
import Image from "next/image";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteMeta, aboutBody, tagline, exhibitions, krak } from "@/content/site";
import Reveal from "@/components/Reveal";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);

  return (
    <>
      <header className="px-6 pb-10 pt-28 sm:px-10 sm:pt-32">
        <Reveal>
          <div className="mb-5">
            <p className="eyebrow text-ink">{dict.nav.about}</p>
            <span className="mt-3 block h-px w-12 bg-ink/25" />
          </div>
          <h1 className="max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-medium leading-[0.9] tracking-tight">
            {dict.about.title}
          </h1>
        </Reveal>
      </header>

      <div className="grid gap-12 px-6 pb-24 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden lg:sticky lg:top-24">
            <Image
              src="/works/hero-a.jpg"
              alt={siteMeta.name}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="max-w-xl font-display text-2xl leading-snug sm:text-[1.9rem] sm:leading-[1.3]">
            {tagline[locale]}
          </p>
          <div className="mt-8 max-w-xl">
            {aboutBody.map((para, i) => (
              <p
                key={i}
                className={`mb-6 leading-relaxed ${
                  i === aboutBody.length - 1
                    ? "font-display text-xl italic text-ink"
                    : "text-lg text-ink-soft"
                }`}
              >
                {para[locale]}
              </p>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-ink-soft">
            {krak.blurb[locale]}{" "}
            <a
              href={krak.url}
              target="_blank"
              rel="noreferrer"
              className="text-ink underline-offset-4 hover:underline"
            >
              {krak.more[locale]}
            </a>
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-canvas transition-transform hover:-translate-y-0.5"
            >
              {dict.nav.contact}
            </Link>
            <a
              href={siteMeta.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-ink"
            >
              Instagram
            </a>
          </div>
        </Reveal>
      </div>

      {/* Exhibitions & fairs */}
      <section className="px-6 pb-40 sm:px-10">
        <Reveal>
          <div className="mb-8">
            <p className="eyebrow text-ink">{dict.about.exhibitions}</p>
            <span className="mt-3 block h-px w-12 bg-ink/25" />
          </div>
          <ul className="max-w-3xl">
            {exhibitions.map((ex, i) => (
              <li
                key={i}
                className="grid grid-cols-[3.5rem_1fr] gap-4 py-3 text-ink-soft sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6"
              >
                <span className="font-display text-ink">{ex.year}</span>
                <span className="text-ink">{ex.title}</span>
                <span className="col-start-2 sm:col-start-3 sm:text-right">{ex.place}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
