"use client";

import { useContext } from "react";

import { DictionaryContext } from "@/i18n/dictionary-provider";

/** Read the current locale and its dictionary inside Client Components. */
export function useDictionary() {
  const value = useContext(DictionaryContext);
  if (!value) {
    throw new Error("useDictionary must be used inside <DictionaryProvider>");
  }
  return value;
}
