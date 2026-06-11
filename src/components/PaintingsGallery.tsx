"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Work } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import WorkCard from "./WorkCard";

export default function PaintingsGallery({
  works,
  locale,
  dict,
  allLabel,
}: {
  works: Work[];
  locale: Locale;
  dict: Dictionary;
  allLabel: string;
}) {
  const seriesList = useMemo(() => {
    const seen = new Map<string, string>();
    for (const w of works) seen.set(w.series.en, w.series[locale]);
    return Array.from(seen, ([key, label]) => ({ key, label }));
  }, [works, locale]);

  const [active, setActive] = useState<string>("__all");

  const filtered =
    active === "__all" ? works : works.filter((w) => w.series.en === active);

  return (
    <div className="px-6 pb-28 sm:px-10">
      {/* filter bar */}
      <div className="mb-12 flex flex-wrap gap-2">
        <FilterChip active={active === "__all"} onClick={() => setActive("__all")}>
          {allLabel}
        </FilterChip>
        {seriesList.map((s) => (
          <FilterChip key={s.key} active={active === s.key} onClick={() => setActive(s.key)}>
            {s.label}
          </FilterChip>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((w) => (
            <motion.div
              key={w.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <WorkCard work={w} locale={locale} dict={dict} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active
          ? "border-ink bg-ink text-canvas"
          : "border-line text-ink-soft hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
