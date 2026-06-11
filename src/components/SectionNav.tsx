"use client";

import { useEffect, useState } from "react";

export type Section = { id: string; label: string };

/*
  Centered scroll-spy under the header. The section you are in reads in full
  ink; the others stay light until you reach them. Desktop only, to keep things
  calm on small screens.
*/
export default function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pointer-events-none fixed left-1/2 top-[4.6rem] z-40 hidden -translate-x-1/2 lg:block">
      <nav className="pointer-events-auto flex items-center gap-7">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => go(s.id)}
            className={`rounded-md px-3 py-1.5 text-[0.78rem] uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-canvas-2/60 hover:backdrop-blur-sm ${
              active === s.id ? "text-ink" : "text-ink-soft/35"
            }`}
          >
            {s.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
