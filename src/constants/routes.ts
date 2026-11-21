import type { Locale } from "@/types";

/** Builders for every internal URL, so paths are never hand-written in components. */
export const ROUTES = {
  home: (locale: Locale) => `/${locale}`,
  section: (locale: Locale, id: string) => `/${locale}#${id}`,
  project: (locale: Locale, slug: string) => `/${locale}/projects/${slug}`,
} as const;
