import type { Metadata } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteMeta, tagline } from "@/content/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isLocale(locale) ? locale : "nl";
  return {
    title: {
      default: `${siteMeta.name} · ${tagline[loc]}`,
      template: `%s · ${siteMeta.name}`,
    },
    description: tagline[loc],
    metadataBase: new URL("https://www.alanisblondeel.com"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={`${newsreader.variable} ${hanken.variable} h-full`}>
      <body className="min-h-full">
        <Preloader name={siteMeta.name} />
        <Nav
          locale={locale}
          dict={dict}
          name={siteMeta.name}
          instagramUrl={siteMeta.instagramUrl}
        />
        <div className="flex min-h-screen flex-col lg:pl-44">
          <main className="flex-1">{children}</main>
          <Footer locale={locale} dict={dict} />
        </div>
      </body>
    </html>
  );
}
