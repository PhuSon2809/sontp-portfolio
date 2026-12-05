import type { Metadata, Viewport } from "next";

import { CustomCursor } from "@/components/common/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { fontMono, fontSans } from "@/configs/fonts";
import { siteConfig } from "@/configs/site.config";
import { locales } from "@/i18n/config";
import en from "@/i18n/dictionaries/en.json";
import { DictionaryProvider } from "@/i18n/dictionary-provider";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { cn } from "@/utils";

import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    metadataBase: new URL(siteConfig.url),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])),
    },
    authors: [{ name: siteConfig.name }],
    // The preview image itself comes from ./opengraph-image.tsx.
    // Link previews stay in English for every locale.
    openGraph: {
      type: "website",
      url: `/${locale}`,
      title: en.meta.title,
      description: en.meta.description,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: en.meta.title,
      description: en.meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#5fa4f2",
};

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <html
      lang={locale}
      className={cn(fontSans.variable, fontMono.variable, "antialiased")}
    >
      {/* Browser extensions (Grammarly, ColorZilla…) add attributes to <body> before React hydrates. */}
      <body className="min-h-dvh overflow-x-clip bg-background font-sans text-foreground" suppressHydrationWarning>
        <noscript>
          <style>{".js-reveal{visibility:visible!important}"}</style>
        </noscript>
        <DictionaryProvider locale={locale} dict={dict}>
          <SmoothScrollProvider>
            <Header />
            <main>{children}</main>
            <Footer />
            <CustomCursor />
          </SmoothScrollProvider>
        </DictionaryProvider>
      </body>
    </html>
  );
}
