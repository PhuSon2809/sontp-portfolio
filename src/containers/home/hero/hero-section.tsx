"use client";

import { Check, ChevronDown, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef, type MouseEvent } from "react";

import { PillButton } from "@/components/common/pill-button";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { siteConfig } from "@/configs/site.config";
import { SECTION_IDS } from "@/constants";
import { useDictionary, useScrollTo } from "@/hooks";

import { Cloud } from "./cloud";
import { HillFar, HillMid, HillNear } from "./hills";

export function HeroSection() {
  const { dict } = useDictionary();
  const scrollTo = useScrollTo();
  const root = useRef<HTMLElement>(null);
  const t = dict.hero;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        const giant = SplitText.create(q("[data-giant]"), { type: "chars" });
        const title = SplitText.create(q("[data-title]"), { type: "words", mask: "words" });

        // 1. Intro ---------------------------------------------------------
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(q("[data-sky]"), { scale: 1.2, duration: 2.6, ease: "power2.out" }, 0)
          .from(q("[data-cloud]"), {
            xPercent: (i) => (i % 2 ? 40 : -40),
            autoAlpha: 0,
            duration: 2.6,
            stagger: 0.08,
            ease: "power3.out",
          }, 0)
          .from(q("[data-hill]"), { yPercent: 70, duration: 1.8, stagger: 0.12 }, 0.15)
          .from(giant.chars, { yPercent: 80, autoAlpha: 0, duration: 1.6, stagger: 0.05 }, 0.45)
          .from(q("[data-badge]"), { y: 20, autoAlpha: 0, duration: 1 }, 0.7)
          .from(title.words, { yPercent: 110, duration: 1.2, stagger: 0.05 }, 0.75)
          .from(q("[data-subtitle]"), { y: 24, autoAlpha: 0, duration: 1 }, 1.05)
          .from(q("[data-cta]"), { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.15)
          .from(q("[data-card]"), {
            y: 80,
            autoAlpha: 0,
            scale: 0.9,
            rotate: (i) => (i - 1) * 6,
            duration: 1.4,
            stagger: 0.14,
            ease: "back.out(1.4)",
          }, 1.1)
          .from(q("[data-scroll-hint]"), { autoAlpha: 0, y: -10, duration: 1 }, 1.7);

        gsap.set(q(".js-reveal"), { visibility: "visible" });

        // 2. Ambient motion ---------------------------------------------------
        q("[data-cloud]").forEach((cloud, i) => {
          gsap.to(cloud, {
            x: i % 2 ? -50 : 50,
            duration: 14 + i * 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });
        q("[data-float]").forEach((card, i) => {
          gsap.to(card, {
            y: -12,
            duration: 2.6 + i * 0.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 0.3,
          });
        });

        // 3. Scroll: pin the hero and fly through the clouds ------------------
        const scroll = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=90%",
            scrub: 1,
            pin: true,
          },
        });
        scroll
          .to(q("[data-content]"), { yPercent: -35, autoAlpha: 0, ease: "none" }, 0)
          .to(q("[data-cards]"), { yPercent: -70, autoAlpha: 0, ease: "none" }, 0)
          .to(q("[data-scroll-hint]"), { autoAlpha: 0, ease: "none" }, 0)
          .to(q("[data-layer='clouds-back']"), { yPercent: -25, ease: "none" }, 0)
          .to(q("[data-layer='giant']"), { yPercent: -45, scale: 1.25, ease: "none" }, 0)
          .to(q("[data-layer='clouds-front']"), { scale: 1.9, autoAlpha: 0.2, ease: "none" }, 0)
          .to(q("[data-layer='hill-far']"), { yPercent: 8, ease: "none" }, 0)
          .to(q("[data-layer='hill-mid']"), { yPercent: 18, ease: "none" }, 0)
          .to(q("[data-layer='hill-near']"), { yPercent: 30, ease: "none" }, 0);

        return () => {
          giant.revert();
          title.revert();
        };
      });

      // 4. Pointer parallax (desktop only) -----------------------------------
      mm.add(`${MOTION_QUERIES.motion} and (hover: hover) and (pointer: fine)`, () => {
        const layers = q("[data-depth]").map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.depth * 40);
            l.y(ny * l.depth * 24);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root, dependencies: [t.title], revertOnUpdate: true },
  );

  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollTo(id);
  };

  return (
    // GSAP wraps the pinned <section> in a .pin-spacer. This outer div is the
    // node React sees as main's child, so React never inserts relative to a
    // node GSAP has moved (that throws "insertBefore … not a child").
    <div>
      <section
        ref={root}
        id={SECTION_IDS.hero}
        className="relative isolate h-svh min-h-[640px] overflow-hidden bg-mist"
      >
        {/* ---------- Scene ---------- */}
        <div data-sky aria-hidden className="absolute inset-0 -z-10 origin-top">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#2a6de0_0%,#4e94ee_35%,#8cc0f6_62%,#d6e9fb_100%)]" />
          <div className="absolute -top-1/4 right-[-10%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.55),transparent_60%)]" />
        </div>

        <div aria-hidden className="js-reveal pointer-events-none absolute inset-0 -z-10">
          {/* far clouds */}
          <div data-layer="clouds-back" className="absolute inset-0">
            <div data-depth="0.3" className="absolute top-[8%] left-[-8%] w-[38vw] min-w-[320px]">
              <div data-cloud><Cloud seed={3} className="w-full opacity-80" /></div>
            </div>
            <div data-depth="0.4" className="absolute top-[14%] right-[-6%] w-[30vw] min-w-[260px]">
              <div data-cloud><Cloud seed={11} puff={70} className="w-full opacity-70" /></div>
            </div>
            <div data-depth="0.25" className="absolute top-[30%] left-[30%] w-[22vw] min-w-[200px]">
              <div data-cloud><Cloud seed={21} puff={60} className="w-full opacity-60" /></div>
            </div>
          </div>

          <div data-layer="hill-far" className="absolute inset-x-0 bottom-0 h-[42%]">
            <div data-hill className="size-full"><HillFar /></div>
          </div>

          {/* giant word */}
          <div data-layer="giant" className="absolute inset-x-0 bottom-[9%] flex justify-center drop-shadow-[0_12px_40px_rgba(30,80,170,0.25)]">
            <span
              key={t.giant}
              data-giant
              data-depth="0.6"
              className="block text-[15vw] leading-[0.9] font-bold tracking-[-0.06em] whitespace-nowrap text-white/85 select-none [mask-image:linear-gradient(180deg,#000_35%,rgba(0,0,0,0.6)_70%,transparent_100%)]"
            >
              {t.giant}
            </span>
          </div>

          {/* near clouds resting on the hills */}
          <div data-layer="clouds-front" className="absolute inset-0 origin-[50%_75%]">
            <div data-depth="1" className="absolute right-[-12%] bottom-[16%] w-[48vw] min-w-[380px]">
              <div data-cloud><Cloud seed={5} puff={110} className="w-full" /></div>
            </div>
            <div data-depth="0.9" className="absolute bottom-[12%] left-[-14%] w-[42vw] min-w-[340px]">
              <div data-cloud><Cloud seed={9} puff={100} className="w-full" /></div>
            </div>
          </div>

          <div data-layer="hill-mid" className="absolute inset-x-0 bottom-0 h-[34%]">
            <div data-hill className="size-full"><HillMid /></div>
          </div>
          <div data-layer="hill-near" className="absolute inset-x-0 bottom-0 h-[24%]">
            <div data-hill className="size-full"><HillNear /></div>
          </div>

          {/* mist that melts into the next section */}
          <div className="absolute inset-x-0 -bottom-1 h-[22%] bg-[linear-gradient(180deg,rgba(243,246,241,0)_0%,rgba(243,246,241,0.85)_60%,#f3f6f1_100%)]" />
        </div>

        {/* ---------- Content ---------- */}
        <div className="container-page relative flex h-full flex-col pt-[max(7.5rem,17vh)] lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div data-content className="js-reveal max-w-3xl">
            <span
              data-badge
              className="inline-flex items-center gap-2 rounded-full bg-sky-deep/85 px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.16em] text-white uppercase shadow-lg shadow-sky-deep/30"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative size-2 rounded-full bg-lime" />
              </span>
              {t.badge}
            </span>

            <h1
              key={t.title}
              data-title
              className="mt-6 text-[2.6rem] leading-[1.08] font-medium tracking-[-0.035em] text-balance text-white drop-shadow-[0_2px_24px_rgba(20,60,140,0.25)] sm:text-6xl lg:text-7xl"
            >
              {t.title}
            </h1>

            <p data-subtitle className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <div data-cta>
                <PillButton href={`#${SECTION_IDS.projects}`} onClick={go(SECTION_IDS.projects)}>
                  {t.primaryCta}
                </PillButton>
              </div>
              <div data-cta>
                <PillButton variant="glass" href={`#${SECTION_IDS.contact}`} onClick={go(SECTION_IDS.contact)}>
                  {t.secondaryCta}
                </PillButton>
              </div>
            </div>
          </div>

          {/* floating cards */}
          <div
            data-cards
            className="js-reveal relative mt-8 hidden w-[300px] shrink-0 flex-col items-end gap-4 lg:flex"
          >
            <div data-card className="w-[280px]">
              <div data-depth="-0.5">
                <div data-float className="glass-dark rounded-3xl p-4 text-white">
                  <div className="flex items-center gap-3">
                    <Image
                      src={siteConfig.avatar}
                      alt={siteConfig.name}
                      width={44}
                      height={44}
                      priority
                      className="size-11 shrink-0 rounded-full object-cover ring-2 ring-lime"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{t.roleCard.title}</p>
                      <p className="truncate text-xs text-white/60">{t.roleCard.company}</p>
                    </div>
                  </div>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                    <MapPin className="size-3.5 text-lime" />
                    {t.roleCard.location}
                  </p>
                </div>
              </div>
            </div>

            <div data-card className="mr-10 w-[230px]">
              <div data-depth="-0.8">
                <div data-float className="glass-tint rounded-3xl p-5 text-white">
                  <p className="text-5xl font-semibold tracking-tight">{t.statCard.value}</p>
                  <p className="mt-2 text-sm leading-snug font-medium text-white/90">{t.statCard.label}</p>
                </div>
              </div>
            </div>

            <div data-card>
              <div data-depth="-0.6">
                <div data-float
                  className="glass-light flex items-center gap-3 rounded-full py-2 pr-2 pl-5 text-sm font-semibold text-ink"
                >
                  {t.platformsCard}
                  <span className="grid size-7 place-items-center rounded-full bg-ink text-lime">
                    <Check className="size-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <a
          data-scroll-hint
          href={`#${SECTION_IDS.about}`}
          onClick={go(SECTION_IDS.about)}
          className="js-reveal absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[0.65rem] tracking-[0.2em] text-ink/60 uppercase"
        >
          {t.scroll}
          <ChevronDown className="size-4 animate-bounce" />
        </a>
      </section>
    </div>
  );
}
