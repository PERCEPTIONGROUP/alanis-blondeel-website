import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects } from "@/content/projects";
import PageHeader from "@/components/PageHeader";
import ProjectsScatter from "@/components/ProjectsScatter";

export default async function ProjectsPage({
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
        eyebrow={dict.projects.title}
        title={dict.projects.title}
        intro={dict.projects.intro}
      />
      <div className="px-6 pb-40 sm:px-10">
        <ProjectsScatter projects={projects} locale={locale} />
      </div>
    </>
  );
}
