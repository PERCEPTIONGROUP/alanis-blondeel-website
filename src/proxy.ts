import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "@/i18n/config";

/*
  Locale routing (Next.js 16 "proxy", formerly middleware).
  Any path without a /nl or /en prefix is redirected to the visitor's preferred
  locale, defaulting to Dutch. The CMS Studio (/studio) and assets are skipped.
*/

function preferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const wantsEn = /\ben\b/i.test(header) && !/\bnl\b/i.test(header.split(",")[0]);
  return wantsEn ? "en" : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, the Sanity Studio, API routes and files with extensions.
  matcher: ["/((?!_next|studio|api|.*\\..*).*)"],
};
