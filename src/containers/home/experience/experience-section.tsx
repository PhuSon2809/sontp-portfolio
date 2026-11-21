"use client";

import { useRef } from "react";

import { SectionHeading } from "@/components/common/section-heading";
import { gsap, MOTION_QUERIES, useGSAP } from "@/configs/gsap.config";
import { EXPERIENCES, SECTION_IDS } from "@/constants";
import { useDictionary } from "@/hooks";
import { formatYearMonth } from "@/utils";

export function ExperienceSection() {
  const { dict, locale } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const t = dict.experience;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        // The timeline line draws itself as you scroll.
        gsap.fromTo(
          q("[data-line]"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: q("[data-timeline]"),
              start: "top 70%",
              end: "bottom 70%",
              scrub: true,
            },
          },
        );

        q("[data-item]").forEach((item) => {
          const dot = item.querySelector("[data-dot]");
          gsap
            .timeline({ scrollTrigger: { trigger: item, start: "top 75%" } })
            .from(item.querySelector("[data-card]"), {
              x: 60,
              autoAlpha: 0,
              duration: 1.1,
              ease: "expo.out",
            })
            .from(item.querySelectorAll("[data-highlight]"), {
              y: 16,
              autoAlpha: 0,
              stagger: 0.06,
              duration: 0.7,
            }, "-=0.7");

          gsap.to(dot, {
            backgroundColor: "#d9f45a",
            scale: 1.4,
            boxShadow: "0 0 0 8px rgba(217,244,90,0.15)",
            duration: 0.4,
            scrollTrigger: {
              trigger: item,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id={SECTION_IDS.experience}
      className="relative overflow-hidden rounded-t-[2.5rem] bg-ink py-24 text-white sm:rounded-t-[4rem] sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-sky-deep/25 blur-[120px]"
      />

      <div className="container-page relative grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={t.eyebrow} title={t.heading} tone="dark" />
        </div>

        <ol data-timeline className="relative">
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-white/10" />
          <span
            data-line
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-lime via-lime to-sky"
          />

          {EXPERIENCES.map((exp) => {
            const item = t.items[exp.id];
            const period = `${formatYearMonth(exp.start, locale)} — ${
              exp.end ? formatYearMonth(exp.end, locale) : t.present
            }`;

            return (
              <li key={exp.id} data-item className="relative pb-14 pl-10 last:pb-0 sm:pl-14">
                <span
                  data-dot
                  aria-hidden
                  className="absolute top-2 left-0 size-[15px] rounded-full border-2 border-ink bg-white/30"
                />
                <article data-card>
                  <p className="font-mono text-xs tracking-[0.15em] text-white/45 uppercase">{period}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{exp.company}</h3>
                  <p className="mt-1 text-sm text-lime">
                    {item.role} <span className="text-white/40">· {item.type}</span>
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-white/70">{item.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {item.highlights.map((h) => (
                      <li key={h} data-highlight className="flex gap-3 text-sm leading-relaxed text-white/60">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-lime" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {exp.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[0.7rem] text-white/70"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
