import type { Locale } from "@/i18n/config";

const eur = new Intl.NumberFormat("nl-BE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number | null, onRequest: string): string {
  if (price == null) return onRequest;
  return eur.format(price);
}

/** Build a locale-prefixed href, e.g. link("/paintings", "en") -> "/en/paintings". */
export function link(path: string, locale: Locale): string {
  if (path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}
