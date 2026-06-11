"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type NavItem = { href: string; label: string };

/* faded, same-tone background that fades in behind an item on hover */
const hover =
  "rounded-md px-3 py-1.5 transition-colors duration-300 hover:bg-canvas-2/60 hover:backdrop-blur-sm";

export default function Nav({
  locale,
  dict,
  name,
  instagramUrl,
}: {
  locale: Locale;
  dict: Dictionary;
  name: string;
  instagramUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items: NavItem[] = [
    { href: `/${locale}/paintings`, label: dict.nav.paintings },
    { href: `/${locale}/lichtvizier`, label: dict.nav.lichtvizier },
    { href: `/${locale}/projecten`, label: dict.nav.projects },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) => pathname.startsWith(href);

  const otherLocale: Locale = locale === "nl" ? "en" : "nl";
  const rest = pathname.replace(/^\/(nl|en)/, "");
  const switchHref = `/${otherLocale}${rest || ""}`;

  const LangToggle = (
    <span className="inline-flex items-center gap-1.5 text-[0.7rem] tracking-[0.15em]">
      <span className={locale === "nl" ? "text-ink" : "text-ink-soft/40"}>NL</span>
      <Link
        href={switchHref}
        className={locale === "en" ? "text-ink" : "text-ink-soft/40 hover:text-ink"}
      >
        EN
      </Link>
    </span>
  );

  return (
    <>
      {/* ---------- Desktop: left vertical rail ---------- */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-44 flex-col justify-between px-7 py-8 lg:flex">
        <div>
          <Link href={`/${locale}`} className={`-mx-3 inline-block font-display text-lg tracking-tight ${hover}`}>
            {name}
          </Link>

          <nav className="mt-14 flex flex-col items-start gap-1.5">
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className={`-mx-3 text-[0.95rem] ${hover} ${
                  isActive(it.href) ? "text-ink" : "text-ink-soft"
                }`}
              >
                {it.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start gap-3">
          {LangToggle}
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[0.72rem] uppercase tracking-[0.15em] text-ink-soft transition-colors hover:text-ink"
          >
            Instagram
          </a>
        </div>
      </aside>

      {/* ---------- Mobile: top bar ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 lg:hidden">
        <Link href={`/${locale}`} className="font-display text-lg tracking-tight">
          {name}
        </Link>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="text-sm tracking-wide">
          Menu
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-canvas px-6 py-5 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg">{name}</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-sm">
                Sluit
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-6">
              {items.map((it) => (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={() => setOpen(false)}
                  className={`font-display text-3xl ${isActive(it.href) ? "text-ink-soft" : "text-ink"}`}
                >
                  {it.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex items-center justify-between pt-8">
              {LangToggle}
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="text-sm text-ink-soft">
                Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
