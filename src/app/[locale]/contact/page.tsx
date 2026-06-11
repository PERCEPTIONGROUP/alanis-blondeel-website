import { Suspense } from "react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteMeta } from "@/content/site";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const dict = getDictionary(locale);

  return (
    <>
      <PageHeader eyebrow={dict.nav.contact} title={dict.contact.title} intro={dict.contact.intro} />

      <div className="grid gap-12 px-6 pb-28 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <Suspense fallback={null}>
            <ContactForm locale={locale} dict={dict} />
          </Suspense>
        </Reveal>

        <Reveal delay={0.1} className="lg:pt-2">
          <div className="space-y-8 text-sm">
            <div>
              <p className="eyebrow text-ink-soft">{dict.contact.emailLabel}</p>
              <a
                href={`mailto:${siteMeta.email}`}
                className="mt-1 block text-lg underline-offset-4 hover:underline"
              >
                {siteMeta.email}
              </a>
            </div>
            <div>
              <p className="eyebrow text-ink-soft">{dict.contact.follow}</p>
              <a
                href={siteMeta.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-lg underline-offset-4 hover:underline"
              >
                @{siteMeta.instagram} ↗
              </a>
            </div>
            <div>
              <p className="eyebrow text-ink-soft">{locale === "nl" ? "Locatie" : "Location"}</p>
              <p className="mt-1 text-lg">{siteMeta.location[locale]}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
