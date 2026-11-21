import { locale as getLocaleParam } from "next/root-params";
import { notFound } from "next/navigation";

import { hasLocale, type Locale } from "./config";
import en from "./dictionaries/en.json";
import vi from "./dictionaries/vi.json";

export type Dictionary = typeof en;

// `satisfies` makes the build fail if vi.json drifts from en.json.
const dictionaries = { en, vi } satisfies Record<Locale, Dictionary>;

/** Current locale from the `[locale]` root segment (server only). */
export async function getLocale(): Promise<Locale> {
  const value = await getLocaleParam();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()];
}
