import type { Locale } from "@/i18n/config";

/** A string that exists in both languages. */
export type I18nText = Record<Locale, string>;

/** Color keys from the design system — used to paint abstract placeholder fields. */
export type PaintColor =
  | "orange"
  | "terra"
  | "ochre"
  | "petrol"
  | "cobalt"
  | "blush"
  | "plum"
  | "moss";

export type WorkCategory = "painting" | "lichtvizier";

export interface Work {
  slug: string;
  title: I18nText;
  series: I18nText;
  category: WorkCategory;
  year: number;
  medium: I18nText;
  /** e.g. "150 × 200 cm" */
  dimensions: string;
  /** price in euro, or null when "price on request" */
  price: number | null;
  forSale: boolean;
  featured: boolean;
  /** Palette for the abstract placeholder field (until a real photo is added). */
  palette: PaintColor[];
  /** Optional real image path (e.g. "/works/onder-de-lagen-1.jpg"). */
  image?: string;
  description: I18nText;
}

export interface Project {
  slug: string;
  title: I18nText;
  year: number;
  role: I18nText;
  /** short one-liner shown in lists */
  summary: I18nText;
  /** long-form paragraphs shown on the detail page */
  body: I18nText[];
  palette: PaintColor[];
  image?: string;
}
