import { locales, type Locale } from "@/i18n/config";

/** Swap (or add) the locale prefix of a pathname: "/en/x" -> "/vi/x". */
export function localizedPath(pathname: string, target: Locale) {
  const segments = pathname.split("/");
  if ((locales as readonly string[]).includes(segments[1])) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}
