import Link from "next/link";
import Image from "next/image";
import type { Work } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPrice } from "@/lib/format";

/* Refined horizontal rail of for-sale work. Scrolls sideways, no dividers. */
export default function WorksRail({
  works,
  locale,
  dict,
}: {
  works: Work[];
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 sm:-mx-10 sm:px-10">
      {works.map((w) => (
        <Link
          key={w.slug}
          href={`/${locale}/werk/${w.slug}`}
          className="group w-[210px] shrink-0 snap-start sm:w-[240px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            {w.image && (
              <Image
                src={w.image}
                alt={w.title[locale]}
                fill
                sizes="240px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            )}
          </div>
          <div className="mt-3">
            <p className="font-display italic leading-tight">{w.title[locale]}</p>
            <p className="mt-1 flex items-center justify-between text-[0.8rem] text-ink-soft">
              <span>{w.series[locale]}</span>
              <span>{formatPrice(w.price, dict.common.onRequest)}</span>
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
