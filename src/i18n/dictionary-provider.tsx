"use client";

import { createContext, type ReactNode } from "react";

import type { Locale } from "./config";
import type { Dictionary } from "./get-dictionary";

type DictionaryContextValue = { locale: Locale; dict: Dictionary };

export const DictionaryContext = createContext<DictionaryContextValue | null>(
  null,
);

export function DictionaryProvider({
  locale,
  dict,
  children,
}: DictionaryContextValue & { children: ReactNode }) {
  return (
    <DictionaryContext.Provider value={{ locale, dict }}>
      {children}
    </DictionaryContext.Provider>
  );
}
