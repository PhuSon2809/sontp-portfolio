"use client";

import { useRef } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { Marquee } from "@/components/common/marquee";
import { SectionHeading } from "@/components/common/section-heading";
import { gsap, MOTION_QUERIES, useGSAP } from "@/configs/gsap.config";
import { MARQUEE_ROWS, SECTION_IDS, SKILL_GROUPS } from "@/constants";
import { useDictionary } from "@/hooks";

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="mx-6 size-5 shrink-0 text-lime sm:mx-10 sm:size-7">
    <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
  </svg>
);

export function SkillsSection() {
  const { dict } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const t = dict.skills;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        // fromTo, not from: the cards have a CSS transform transition (hover lift), so on a re-run
        // (Strict Mode, HMR) `from` could read a mid-transition offset and keep it as the end value.
        gsap.fromTo(
          q("[data-group]"),
          { y: 50, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: q("[data-groups]"), start: "top 85%" },
          },
        );
        gsap.fromTo(
          q("[data-chip]"),
          { scale: 0.6, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.015,
            ease: "back.out(2)",
            delay: 0.3,
            scrollTrigger: { trigger: q("[data-groups]"), start: "top 85%" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id={SECTION_IDS.skills} className="relative overflow-x-clip bg-mist pt-12 pb-24 sm:pt-16 sm:pb-32">
      {/* marquee band */}
      <div className="-mx-[5%] w-[110%] -rotate-2 border-y border-ink/10 bg-ink py-5 sm:py-7">
        <Marquee
          items={MARQUEE_ROWS[0]}
          separator={<Star />}
          renderItem={(item) => (
            <span className="text-3xl font-semibold tracking-tight whitespace-nowrap text-white sm:text-5xl">
              {item}
            </span>
          )}
        />
      </div>
      <div className="-mx-[5%] mt-3 w-[110%] rotate-1 bg-lime py-3 sm:py-4">
        <Marquee
          items={MARQUEE_ROWS[1]}
          reverse
          duration={50}
          separator={<span className="mx-5 text-ink/40 sm:mx-8">✦</span>}
          renderItem={(item) => (
            <span className="font-mono text-sm tracking-[0.15em] whitespace-nowrap text-ink uppercase sm:text-base">
              {item}
            </span>
          )}
        />
      </div>

      <div className="relative isolate mt-24 sm:mt-32">
        <GlowBlobs
          className="overflow-visible"
          blobs={[
            { className: "top-[30%] -left-[8%] size-[30rem]", color: "#5fa4f2", opacity: 0.6, duration: 24 },
            { className: "top-[50%] right-[-6%] size-[28rem]", color: "#d9f45a", opacity: 0.65, duration: 21, delay: -8 },
            { className: "bottom-[-10%] left-[35%] size-[24rem]", color: "#2a6de0", opacity: 0.28, duration: 28, delay: -4 },
          ]}
        />
        <div className="container-page">
          <SectionHeading eyebrow={t.eyebrow} title={t.heading} />

          <div data-groups className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, i) => (
              <div
                key={group.id}
                data-group
                className="group glass-light rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5 sm:p-7"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold text-ink">{t.groups[group.id]}</h3>
                  <span className="font-mono text-xs text-ink/35">0{i + 1}</span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      data-chip
                      className="rounded-full border border-white/90 bg-white/60 px-3 py-1.5 text-sm text-ink/80 shadow-[0_2px_8px_-4px_rgba(16,42,92,0.25)] transition-colors duration-300 hover:border-ink! hover:bg-ink! hover:text-lime!"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
