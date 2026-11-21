"use client";

import { ArrowUp } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { siteConfig } from "@/configs/site.config";
import { SOCIAL_LINKS } from "@/constants";
import { useDictionary, useScrollTo } from "@/hooks";

export function Footer() {
  const { dict } = useDictionary();
  const scrollTo = useScrollTo();

  return (
    <footer className="bg-ink text-white/60">
      <div className="container-page flex flex-col gap-6 border-t border-white/10 py-8 text-sm md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Logo className="text-white [&>span:first-child]:bg-lime [&>span:first-child]:text-ink" />
          <span className="hidden text-white/40 sm:inline">·</span>
          <span className="hidden sm:inline">{dict.footer.builtWith}</span>
        </div>

        <div className="flex items-center gap-6">
          <ul className="flex items-center gap-4">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target={s.id === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="transition-colors hover:text-lime"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollTo("top")}
            aria-label={dict.footer.backToTop}
            className="grid size-9 place-items-center rounded-full border border-white/15 transition-colors hover:border-lime hover:text-lime"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
      <p className="container-page pb-8 text-xs text-white/35">
        © {siteConfig.name}. {dict.footer.rights}
      </p>
    </footer>
  );
}
