"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useDictionary } from "@/hooks";
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/i18n/config";
import { cn, localizedPath } from "@/utils";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const { locale: current, dict } = useDictionary();

  return (
    <div
      role="group"
      aria-label={dict.nav.language}
      className={cn(
        "relative inline-flex items-center rounded-full bg-ink/5 p-0.5 text-[0.7rem] font-semibold",
        className,
      )}
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={localizedPath(pathname, locale)}
            scroll={false}
            hrefLang={locale}
            aria-current={active ? "true" : undefined}
            aria-label={localeLabels[locale].full}
            onClick={() => rememberLocale(locale)}
            className={cn(
              "relative rounded-full px-2.5 py-1 transition-colors duration-300",
              active ? "bg-ink text-lime" : "text-ink/60 hover:text-ink",
            )}
          >
            {localeLabels[locale].short}
          </Link>
        );
      })}
    </div>
  );
}
