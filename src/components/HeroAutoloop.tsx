"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Work } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPrice } from "@/lib/format";

export default function HeroAutoloop({
  locale,
  dict,
  name,
  works,
}: {
  locale: Locale;
  dict: Dictionary;
  name: string;
  works: Work[];
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || works.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % works.length), 4500);
    return () => clearInterval(t);
  }, [reduce, works.length]);

  const current = works[index] ?? works[0];

  return (
    <section className="relative min-h-[100svh] overflow-hidden px-6">
      {/* name on one line, nudged slightly up, peeking out behind the image */}
      <h1
        className="pointer-events-none absolute inset-x-0 top-[34%] z-0 -translate-y-1/2 select-none whitespace-nowrap text-center font-display font-light leading-none tracking-[-0.02em] text-ink"
      >
        <span className="text-[clamp(1.9rem,11vw,9.5rem)]">{name}</span>
      </h1>

      {/* centered, auto-switching work */}
      {current && (
        <Link
          href={`/${locale}/werk/${current.slug}`}
          className="group absolute left-1/2 top-[52%] z-10 block w-[min(72vw,330px)] -translate-x-1/2 -translate-y-1/2 lg:w-[clamp(290px,24vw,380px)]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_30px_80px_-30px_rgba(20,16,12,0.45)]">
            <AnimatePresence>
              <motion.div
                key={current.slug}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0"
              >
                {current.image && (
                  <Image
                    src={current.image}
                    alt={current.title[locale]}
                    fill
                    priority
                    sizes="(max-width: 1024px) 74vw, 27vw"
                    className="object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex items-baseline justify-between text-sm">
            <span className="font-display italic text-ink">{current.title[locale]}</span>
            <span className="text-ink-soft">
              {formatPrice(current.price, dict.common.onRequest)}
            </span>
          </div>
        </Link>
      )}

      {/* quiet scroll cue */}
      <span className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[0.7rem] tracking-[0.2em] uppercase text-ink-soft/60">
        {dict.hero.scroll}
      </span>
    </section>
  );
}
