import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects, getProject } from "@/content/projects";
import Reveal from "@/components/Reveal";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="px-6 pb-28 pt-28 sm:px-10 sm:pt-32">
      <Reveal>
        <Link
          href={`/${locale}/projecten`}
          className="eyebrow text-ink-soft transition-colors hover:text-ink"
        >
          ← {dict.common.backTo} {dict.projects.title}
        </Link>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-tight">
          {project.title[locale]}
        </h1>
        <div className="mt-5 flex flex-wrap gap-x-8 gap-y-1 text-sm text-ink-soft">
          <span>{project.year}</span>
          <span>
            {dict.projects.role}: {project.role[locale]}
          </span>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title[locale]}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          )}
        </div>
      </Reveal>

      <Reveal className="mt-12 max-w-2xl">
        {project.body.map((para, i) => (
          <p key={i} className="mb-6 text-lg leading-relaxed text-ink/90">
            {para[locale]}
          </p>
        ))}
      </Reveal>
    </article>
  );
}
