import Link from "next/link";
import Image from "next/image";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { lichtvizierWorks } from "@/content/works";
import { formatPrice } from "@/lib/format";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";

export default async function LichtvizierPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader
        eyebrow="Lichtvizier"
        title={dict.lichtvizier.title}
        intro={dict.lichtvizier.intro}
      />

      <div className="flex flex-col gap-28 px-6 pb-40 sm:px-10">
        {lichtvizierWorks.map((w, i) => (
          <Reveal key={w.slug}>
            <Link
              href={`/${locale}/werk/${w.slug}`}
              className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-20"
            >
              <div className={`relative aspect-[4/3] overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                {w.image && (
                  <Image
                    src={w.image}
                    alt={w.title[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className={i % 2 ? "lg:order-1" : ""}>
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-soft">
                  {w.series[locale]} · {w.year}
                </p>
                <h2 className="mt-2 font-display text-3xl italic sm:text-4xl">{w.title[locale]}</h2>
                <p className="mt-4 max-w-md text-ink-soft">{w.description[locale]}</p>
                <p className="mt-6 text-sm">
                  {w.dimensions} · {formatPrice(w.price, dict.common.onRequest)}
                </p>
                <span className="mt-6 inline-block text-sm text-orange underline-offset-4 group-hover:underline">
                  {dict.featured.interested}
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
