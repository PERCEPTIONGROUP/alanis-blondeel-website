import Link from "next/link";
import Image from "next/image";
import type { Work } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPrice } from "@/lib/format";
import ColorField from "./ColorField";

export default function WorkCard({
  work,
  locale,
  dict,
}: {
  work: Work;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Link href={`/${locale}/werk/${work.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
        {work.image ? (
          <Image
            src={work.image}
            alt={work.title[locale]}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <ColorField
            palette={work.palette}
            seed={work.slug}
            className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        )}
        {work.forSale && (
          <span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-3 py-1 text-[0.65rem] tracking-widest backdrop-blur-sm">
            {dict.common.forSale.toUpperCase()}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <div>
          <h3 className="font-display text-lg leading-tight">{work.title[locale]}</h3>
          <p className="text-sm text-ink-soft">
            {work.series[locale]} · {work.year}
          </p>
        </div>
        <span className="shrink-0 text-sm text-ink-soft">
          {formatPrice(work.price, dict.common.onRequest)}
        </span>
      </div>
    </Link>
  );
}
