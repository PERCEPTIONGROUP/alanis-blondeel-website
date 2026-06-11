import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { works, getWork } from "@/content/works";
import { formatPrice } from "@/lib/format";
import ColorField from "@/components/ColorField";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/Reveal";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    works.map((w) => ({ locale, slug: w.slug })),
  );
}

export default async function WorkDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);
  const work = getWork(slug);
  if (!work) notFound();

  const backHref =
    work.category === "lichtvizier" ? `/${locale}/lichtvizier` : `/${locale}/paintings`;
  const backLabel =
    work.category === "lichtvizier" ? dict.lichtvizier.title : dict.paintings.title;

  const related = works
    .filter((w) => w.slug !== work.slug && w.series.en === work.series.en)
    .slice(0, 3);
  const fallbackRelated = works.filter((w) => w.slug !== work.slug).slice(0, 3);
  const more = related.length ? related : fallbackRelated;

  return (
    <article className="px-6 pb-28 pt-28 sm:px-10 sm:pt-32">
      <Reveal>
        <Link href={backHref} className="eyebrow text-ink-soft transition-colors hover:text-ink">
          ← {dict.common.backTo} {backLabel}
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {work.image ? (
              <Image
                src={work.image}
                alt={work.title[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
                className="object-cover"
              />
            ) : (
              <ColorField palette={work.palette} seed={work.slug} blobs={6} className="h-full w-full" />
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:sticky lg:top-12 lg:self-start">
          <p className="eyebrow text-ink-soft">{work.series[locale]}</p>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[0.95]">
            {work.title[locale]}
          </h1>
          <p className="mt-6 max-w-md text-ink-soft">{work.description[locale]}</p>

          <dl className="mt-8 grid max-w-sm grid-cols-2 gap-y-3 pt-2 text-sm">
            <dt className="text-ink-soft">{dict.common.year}</dt>
            <dd>{work.year}</dd>
            <dt className="text-ink-soft">{dict.common.medium}</dt>
            <dd>{work.medium[locale]}</dd>
            <dt className="text-ink-soft">{dict.common.dimensions}</dt>
            <dd>{work.dimensions}</dd>
            <dt className="text-ink-soft">{dict.common.price}</dt>
            <dd className="font-medium">{formatPrice(work.price, dict.common.onRequest)}</dd>
          </dl>

          {work.forSale && (
            <Link
              href={`/${locale}/contact?work=${work.slug}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-canvas transition-transform hover:-translate-y-0.5"
            >
              {dict.common.inquire}
              <span aria-hidden>→</span>
            </Link>
          )}
        </Reveal>
      </div>

      {/* related */}
      <section className="mt-28 pt-4">
        <h2 className="mb-8 font-display text-2xl">{dict.featured.viewAll}</h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {more.map((w) => (
            <WorkCard key={w.slug} work={w} locale={locale} dict={dict} />
          ))}
        </div>
      </section>
    </article>
  );
}
