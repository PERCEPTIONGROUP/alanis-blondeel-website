import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { paintings } from "@/content/works";
import PageHeader from "@/components/PageHeader";
import PaintingsGallery from "@/components/PaintingsGallery";

export default async function PaintingsPage({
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
        eyebrow={dict.common.allWork}
        title={dict.paintings.title}
        intro={dict.paintings.intro}
      />
      <PaintingsGallery
        works={paintings}
        locale={locale}
        dict={dict}
        allLabel={dict.paintings.filterAll}
      />
    </>
  );
}
