import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { siteMeta, krak } from "@/content/site";

export default function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="px-6 pb-12 pt-24 sm:px-10">
      {/* Where the work can be seen & bought */}
      <a
        href={krak.url}
        target="_blank"
        rel="noreferrer"
        className="group mb-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-10"
      >
        <Image
          src="/krak.png"
          alt={krak.name}
          width={879}
          height={446}
          className="h-12 w-auto sm:h-14"
        />
        <span className="max-w-md">
          <span className="block text-[0.72rem] uppercase tracking-[0.18em] text-ink-soft">
            {krak.label[locale]}
          </span>
          <span className="mt-1 block text-ink">
            {krak.address}.{" "}
            <span className="text-ink-soft underline-offset-4 group-hover:text-ink group-hover:underline">
              {krak.more[locale]}
            </span>
          </span>
        </span>
      </a>

      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl">{siteMeta.name}</p>
          <a
            href={`mailto:${siteMeta.email}`}
            className="mt-2 block text-ink-soft transition-colors hover:text-ink"
          >
            {siteMeta.email}
          </a>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
          <Link href={`/${locale}/paintings`} className="hover:text-ink">
            {dict.nav.paintings}
          </Link>
          <Link href={`/${locale}/lichtvizier`} className="hover:text-ink">
            {dict.nav.lichtvizier}
          </Link>
          <Link href={`/${locale}/projecten`} className="hover:text-ink">
            {dict.nav.projects}
          </Link>
          <Link href={`/${locale}/about`} className="hover:text-ink">
            {dict.nav.about}
          </Link>
          <a href={siteMeta.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
            Instagram ↗
          </a>
        </nav>
      </div>
      <p className="mt-10 text-xs text-ink-soft/70">
        © {siteMeta.name}. {dict.footer.rights}.
      </p>
    </footer>
  );
}
