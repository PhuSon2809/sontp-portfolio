"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type MouseEvent } from "react";

import { LanguageSwitcher } from "@/components/common/language-switcher";
import { Logo } from "@/components/common/logo";
import { PillButton } from "@/components/common/pill-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { gsap, MOTION_QUERIES, ScrollTrigger, useGSAP } from "@/configs/gsap.config";
import { NAV_ITEMS, ROUTES, SECTION_IDS } from "@/constants";
import { useDictionary, useScrollTo } from "@/hooks";
import type { SectionId } from "@/types";
import { cn } from "@/utils";

export function Header() {
  const { dict, locale } = useDictionary();
  const scrollTo = useScrollTo();
  const pathname = usePathname();
  const isHome = pathname === ROUTES.home(locale);
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      const header = ref.current;
      if (!header) return;

      // Highlight the nav link of the section that crosses the viewport middle.
      const updateActive = () => {
        const middle = window.innerHeight / 2;
        const current = NAV_ITEMS.find(({ id }) => {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          return rect && rect.top <= middle && rect.bottom >= middle;
        });
        setActive(current?.id ?? null);
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: updateActive,
        onRefresh: updateActive,
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        gsap.fromTo(
          header,
          { yPercent: -150, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.2, delay: 0.6, ease: "expo.out" },
        );

        // Slide away while scrolling down, come back when scrolling up.
        const hide = gsap.to(header, {
          yPercent: -150,
          duration: 0.4,
          ease: "power2.inOut",
          paused: true,
        });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (self.direction === 1 && self.scroll() > 240) hide.play();
            else if (self.direction === -1) hide.reverse();
          },
        });
      });
      mm.add(MOTION_QUERIES.reduced, () => {
        gsap.set(header, { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  // On the home page links smooth-scroll; elsewhere they navigate to /[locale]#id.
  const hrefFor = (id: string) => {
    if (isHome) return `#${id}`;
    return id === SECTION_IDS.hero ? ROUTES.home(locale) : ROUTES.section(locale, id);
  };

  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (!isHome) return;
    event.preventDefault();
    scrollTo(id);
  };

  return (
    <header
      ref={ref}
      className="js-reveal fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Main"
        className="glass-light flex w-full max-w-4xl items-center justify-between gap-4 rounded-2xl py-2 pr-2 pl-4 text-ink"
      >
        <Link href={hrefFor(SECTION_IDS.hero)} onClick={go(SECTION_IDS.hero)} aria-label={dict.nav.home}>
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map(({ id, labelKey }) => (
            <li key={id}>
              <Link
                href={hrefFor(id)}
                onClick={go(id)}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[0.7rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                  active === id ? "bg-ink/8 text-ink" : "text-ink/55 hover:text-ink",
                )}
              >
                {dict.nav[labelKey]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <PillButton
            variant="dark"
            size="sm"
            href={hrefFor(SECTION_IDS.contact)}
            onClick={go(SECTION_IDS.contact)}
            className="hidden sm:inline-flex"
          >
            {dict.nav.cta}
          </PillButton>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label={dict.nav.openMenu}
              className="grid size-9 place-items-center rounded-full bg-ink text-lime lg:hidden"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent
              side="right"
              // Floating panel: inset from every edge with rounded corners
              // (same data-[side=right] prefix so these replace the shadcn defaults).
              className="overflow-hidden rounded-[2rem] border border-white/15 bg-ink/65 text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl backdrop-saturate-150 data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-auto data-[side=right]:w-[calc(100vw-1.5rem)] data-[side=right]:max-w-sm data-[side=right]:border-l data-[side=right]:sm:max-w-sm [&>[data-slot=sheet-close]]:top-5 [&>[data-slot=sheet-close]]:right-5 [&>[data-slot=sheet-close]]:rounded-full [&>[data-slot=sheet-close]]:text-white [&>[data-slot=sheet-close]]:hover:bg-white/10"
            >
              <SheetHeader>
                <SheetTitle className="text-white">
                  <Logo className="[&>span:first-child]:bg-lime [&>span:first-child]:text-ink" />
                </SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col gap-1 px-4">
                {NAV_ITEMS.map(({ id, labelKey }, i) => (
                  <li key={id}>
                    <Link
                      href={hrefFor(id)}
                      onClick={go(id)}
                      className="flex items-baseline gap-4 border-b border-white/10 py-4 text-3xl font-semibold tracking-tight transition-colors hover:text-lime"
                    >
                      <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                      {dict.nav[labelKey]}
                    </Link>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
