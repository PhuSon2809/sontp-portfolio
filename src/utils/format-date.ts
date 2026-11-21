import type { Locale, YearMonth } from "@/types";

/** "2025-11" -> "Nov 2025" (en) / "thg 11, 2025" (vi) */
export function formatYearMonth(value: YearMonth, locale: Locale) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
