"use client";

import { ArrowRight } from "lucide-react";
import { useRef } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { SectionHeading } from "@/components/common/section-heading";
import { gsap, MOTION_QUERIES, useGSAP, withMotion } from "@/configs/gsap.config";
import { PROJECTS, ROUTES, SECTION_IDS } from "@/constants";
import { useDictionary } from "@/hooks";

import { ProjectCard } from "./project-card";

export function ProjectsSection() {
  const { dict, locale } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const t = dict.projects;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // Wide and tall screens: pin the section and scroll the cards horizontally.
      mm.add(withMotion(MOTION_QUERIES.pinLayout), () => {
        const el = track.current;
        if (!el) return;
        const distance = () => el.scrollWidth - window.innerWidth;

        const scroll = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-pin]"),
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(q("[data-progress]"), {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-pin]"), start: "top top", end: () => `+=${distance()}`, scrub: true },
        });

        // Cards tilt slightly while moving, then settle.
        q("[data-project]").forEach((card) => {
          gsap.fromTo(
            card,
            { rotate: 4, y: 40 },
            {
              rotate: 0,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scroll,
                start: "left right",
                end: "center center",
                scrub: true,
              },
            },
          );
        });
      });

      // Phones, tablets and short windows: simple stacked reveal.
      mm.add(withMotion(MOTION_QUERIES.stackLayout), () => {
        q("[data-project]").forEach((card) => {
          gsap.from(card, {
            y: 70,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    // [data-pin] is the section's only child, so the .pin-spacer GSAP adds around
    // it never sits between nodes React has to insert next to.
    <section ref={root} id={SECTION_IDS.projects} className="relative bg-mist">
      {/* Pinned layout: safe-centred so a tall block never slides above the top edge. */}
      <div data-pin className="relative isolate py-24 sm:py-32 pin-layout:flex pin-layout:h-svh pin-layout:flex-col pin-layout:justify-center-safe pin-layout:overflow-hidden pin-layout:pt-20 pin-layout:pb-6">
        {/* Cards slide over these while the section is pinned — the glass refracts them. */}
        <GlowBlobs
          blobs={[
            { className: "top-[30%] left-[10%] size-[30rem]", color: "#5fa4f2", opacity: 0.5, duration: 25 },
            { className: "top-[45%] left-[45%] size-[26rem]", color: "#d9f45a", opacity: 0.55, duration: 20, delay: -5 },
            { className: "top-[25%] right-[5%] size-[28rem]", color: "#a78bfa", opacity: 0.35, duration: 28, delay: -10 },
          ]}
        />
        <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.heading}
            description={t.description}
            className="pin-layout:gap-4"
            titleClassName="pin-layout:text-5xl"
            descriptionClassName="pin-short:hidden"
          />
          <p className="hidden items-center gap-2 font-mono text-xs tracking-[0.15em] text-ink/45 uppercase pin-layout:flex">
            {t.dragHint}
            <ArrowRight className="size-4" />
          </p>
        </div>

        <div
          ref={track}
          className="container-page mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 pin-layout:mt-8 pin-layout:flex pin-layout:w-max pin-layout:max-w-none pin-layout:gap-6 pin-layout:pr-[8vw] pin-layout:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              t={t}
              href={ROUTES.project(locale, project.slug)}
              cursorLabel={dict.cursor.view}
              className="pin-layout:w-[clamp(300px,min(28vw,40vh),420px)] pin-layout:shrink-0"
            />
          ))}
        </div>

        <div className="container-page mt-6 hidden pin-layout:block">
          <div className="h-px w-full bg-ink/10">
            <div data-progress className="h-px origin-left scale-x-0 bg-ink" />
          </div>
        </div>
      </div>
    </section>
  );
}
