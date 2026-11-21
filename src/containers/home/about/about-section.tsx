"use client";

import { Sparkles } from "lucide-react";
import { useRef } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { SECTION_IDS } from "@/constants";
import { useDictionary } from "@/hooks";

export function AboutSection() {
  const { dict } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const t = dict.about;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        // Words light up one by one as the paragraph scrolls through the view.
        const split = SplitText.create(q("[data-statement]"), { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: q("[data-statement]"),
              start: "top 80%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );

        gsap.from(q("[data-eyebrow]"), {
          autoAlpha: 0,
          x: -20,
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        gsap.from(q("[data-stat]"), {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-stats]"), start: "top 85%" },
        });

        // Count the numbers up from zero.
        // Write into React's own text node so later re-renders stay in sync.
        q("[data-count]").forEach((el) => {
          const node = el.firstChild;
          if (!node) return;
          const target = Number(el.dataset.count);
          const counter = { value: 0 };
          gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
            onUpdate: () => {
              node.nodeValue = String(Math.round(counter.value));
            },
          });
        });

        gsap.from(q("[data-goal]"), {
          autoAlpha: 0,
          y: 30,
          scrollTrigger: { trigger: q("[data-goal]"), start: "top 90%" },
        });

        return () => split.revert();
      });
    },
    { scope: root, dependencies: [t.statement], revertOnUpdate: true },
  );

  return (
    <section ref={root} id={SECTION_IDS.about} className="relative isolate overflow-hidden bg-mist py-24 sm:py-32">
      <GlowBlobs
        blobs={[
          { className: "-right-[10%] bottom-[5%] size-[34rem]", color: "#5fa4f2", opacity: 0.6, duration: 26 },
          { className: "bottom-[-10%] left-[5%] size-[26rem]", color: "#d9f45a", opacity: 0.65, duration: 20, delay: -6 },
          { className: "top-[45%] left-[40%] size-[22rem]", color: "#67e8f9", opacity: 0.3, duration: 30, delay: -12 },
        ]}
      />
      <div className="container-page">
        <span
          data-eyebrow
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-sky-deep uppercase"
        >
          <span className="size-1.5 rounded-full bg-sky-deep" />
          {t.eyebrow}
        </span>

        <p
          key={t.statement}
          data-statement
          className="mt-8 max-w-5xl text-[1.7rem] leading-[1.25] font-medium tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
        >
          {t.statement}
        </p>

        <div data-stats className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.stats.map((stat) => (
            <div
              key={stat.label}
              data-stat
              className="group glass-light relative overflow-hidden rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5 sm:p-8"
            >
              <p className="text-5xl font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-sky-deep sm:text-6xl">
                <span data-count={stat.value}>{stat.value}</span>
                {stat.suffix}
              </p>
              <p className="mt-3 text-sm text-ink/60">
                {stat.label}
              </p>
              <span aria-hidden className="absolute -right-6 -bottom-6 size-24 rounded-full bg-lime/0 blur-2xl transition-colors duration-500 group-hover:bg-lime/60" />
            </div>
          ))}
        </div>

        <p
          data-goal
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink"
        >
          <Sparkles className="size-4" />
          {t.goal}
        </p>
      </div>
    </section>
  );
}
