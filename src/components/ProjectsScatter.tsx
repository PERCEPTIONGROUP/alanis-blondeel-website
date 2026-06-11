import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import Reveal from "./Reveal";

/*
  Kris-kross project layout. On large screens each project sits at its own
  column and height, so scrolling reveals them off the diagonal rather than in
  a tidy row. On small screens they stack.
*/

const LAYOUT = [
  { col: "lg:col-start-1 lg:col-span-6", off: "lg:mt-0", ratio: "aspect-[4/5]" },
  { col: "lg:col-start-8 lg:col-span-5", off: "lg:mt-[16vh]", ratio: "aspect-[3/4]" },
  { col: "lg:col-start-2 lg:col-span-5", off: "lg:mt-[6vh]", ratio: "aspect-[5/4]" },
  { col: "lg:col-start-8 lg:col-span-5", off: "lg:mt-[2vh]", ratio: "aspect-[4/5]" },
  { col: "lg:col-start-1 lg:col-span-6", off: "lg:mt-[4vh]", ratio: "aspect-[3/2]" },
];

export default function ProjectsScatter({
  projects,
  locale,
}: {
  projects: Project[];
  locale: Locale;
}) {
  return (
    <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
      {projects.map((p, i) => {
        const l = LAYOUT[i % LAYOUT.length];
        return (
          <div key={p.slug} className={`${l.col} ${l.off}`}>
            <Reveal y={40}>
              <Link href={`/${locale}/projecten/${p.slug}`} className="group block">
                <div className={`relative w-full overflow-hidden ${l.ratio}`}>
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={p.title[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl italic sm:text-3xl">{p.title[locale]}</h3>
                  <span className="shrink-0 text-sm text-ink-soft">{p.year}</span>
                </div>
                <p className="mt-1 max-w-md text-sm text-ink-soft">{p.summary[locale]}</p>
              </Link>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
