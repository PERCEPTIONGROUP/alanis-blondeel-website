import Link from "next/link";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteMeta, statement } from "@/content/site";
import { featuredWorks, forSaleWorks } from "@/content/works";
import { projects } from "@/content/projects";
import HeroAutoloop from "@/components/HeroAutoloop";
import SectionNav from "@/components/SectionNav";
import WorksRail from "@/components/WorksRail";
import ProjectsScatter from "@/components/ProjectsScatter";
import Reveal from "@/components/Reveal";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);

  const sections = [
    { id: "intro", label: dict.nav.home },
    { id: "te-koop", label: dict.featured.eyebrow },
    { id: "over", label: dict.nav.about },
    { id: "projecten", label: dict.nav.projects },
  ];

  return (
    <>
      <SectionNav sections={sections} />

      <section id="intro" className="lg:-ml-44 lg:w-screen">
        <HeroAutoloop locale={locale} dict={dict} name={siteMeta.name} works={featuredWorks} />
      </section>

      {/* ---------- For sale: refined horizontal rail ---------- */}
      <section id="te-koop" className="px-6 py-24 sm:px-10 sm:py-32">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-soft">
              {dict.featured.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl italic sm:text-4xl">{dict.featured.title}</h2>
          </div>
          <Link
            href={`/${locale}/paintings`}
            className="shrink-0 text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            {dict.featured.viewAll}
          </Link>
        </Reveal>
        <WorksRail works={forSaleWorks} locale={locale} dict={dict} />
      </section>

      {/* ---------- Statement, centered ---------- */}
      <section id="over" className="flex flex-col items-center px-6 py-28 text-center sm:px-10 sm:py-40">
        <Reveal className="max-w-3xl">
          <p className="font-sans text-[clamp(1.3rem,2.8vw,2rem)] font-light leading-[1.55] tracking-tight">
            {statement[locale]}
          </p>
          <Link
            href={`/${locale}/about`}
            className="mt-10 inline-block text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            {dict.nav.about}
          </Link>
        </Reveal>
      </section>

      {/* ---------- Projects: kris-kross ---------- */}
      <section id="projecten" className="px-6 pb-40 pt-16 sm:px-10">
        <Reveal className="mb-16 text-center">
          <p className="text-[0.72rem] uppercase tracking-[0.18em] text-ink-soft">
            {dict.projects.title}
          </p>
          <h2 className="mt-2 font-display text-4xl italic sm:text-5xl">{dict.projects.intro}</h2>
        </Reveal>
        <ProjectsScatter projects={projects} locale={locale} />
      </section>
    </>
  );
}
