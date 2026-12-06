"use client";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { ProjectCover } from "@/components/common/project-cover";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { getNextProject, getProjectBySlug, ROUTES, SECTION_IDS } from "@/constants";
import { Cloud } from "@/containers/home/hero/cloud";
import { useDictionary } from "@/hooks";
import type { ProjectLinks } from "@/types";
import { cn } from "@/utils";

const LINK_ORDER: (keyof ProjectLinks)[] = ["live", "appStore", "googlePlay", "code"];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <h2 className="flex items-baseline gap-3 font-mono text-xs tracking-[0.2em] text-ink/50 uppercase lg:sticky lg:top-28 lg:self-start">
      <span className="text-sky-deep">{index}</span>
      {children}
    </h2>
  );
}

export function ProjectDetailContainer({ slug }: { slug: string }) {
  const { dict, locale } = useDictionary();
  const root = useRef<HTMLElement>(null);

  const project = getProjectBySlug(slug);
  const next = getNextProject(slug);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        const title = SplitText.create(q("[data-title]"), { type: "words", mask: "words" });
        const overview = SplitText.create(q("[data-overview]"), { type: "words" });
        const nextTitle = SplitText.create(q("[data-next-title]"), { type: "words", mask: "words" });

        // Intro
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(q("[data-back]"), { x: -20, autoAlpha: 0, duration: 0.8 }, 0.1)
          .from(q("[data-eyebrow]"), { y: 16, autoAlpha: 0, duration: 0.8 }, 0.2)
          .from(title.words, { yPercent: 110, duration: 1.2, stagger: 0.06 }, 0.25)
          .from(q("[data-intro]"), { y: 24, autoAlpha: 0, duration: 1 }, 0.55)
          .from(q("[data-meta]"), { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.65)
          .from(q("[data-cloud]"), { xPercent: (i) => (i % 2 ? 30 : -30), autoAlpha: 0, duration: 2.2 }, 0);

        gsap.set(q(".js-reveal"), { visibility: "visible" });

        q("[data-cloud]").forEach((cloud, i) => {
          gsap.to(cloud, { x: i % 2 ? -40 : 40, duration: 12 + i * 4, ease: "sine.inOut", repeat: -1, yoyo: true });
        });

        // Cover: opens up from an inset frame and settles its zoom.
        gsap.fromTo(
          q("[data-cover]"),
          { clipPath: "inset(12% 8% 0% 8% round 2rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 2rem)",
            ease: "none",
            scrollTrigger: { trigger: q("[data-cover]"), start: "top 85%", end: "top 25%", scrub: true },
          },
        );
        gsap.fromTo(
          q("[data-cover-inner]"),
          { scale: 1.2 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: q("[data-cover]"), start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        gsap.fromTo(
          overview.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: q("[data-overview]"), start: "top 80%", end: "bottom 55%", scrub: true },
          },
        );

        q("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 50,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        // fromTo, not from: the chips' CSS transform transition can still hold a mid-way scale when
        // this re-runs (Strict Mode, locale switch), and `from` would then lock that in as the end value.
        gsap.fromTo(
          q("[data-chip]"),
          { scale: 0.6, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.6,
            stagger: 0.04,
            ease: "back.out(2)",
            scrollTrigger: { trigger: q("[data-stack]"), start: "top 85%" },
          },
        );

        q("[data-shot]").forEach((shot, i) => {
          gsap.fromTo(
            shot,
            { y: 60 + i * 40 },
            { y: -20, ease: "none", scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });

        gsap.from(nextTitle.words, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.06,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-next]"), start: "top 75%" },
        });

        return () => {
          title.revert();
          overview.revert();
          nextTitle.revert();
        };
      });
    },
    { scope: root, dependencies: [slug, locale], revertOnUpdate: true },
  );

  if (!project) return null;

  const t = dict.projects;
  const item = t.items[project.id];
  const nextItem = t.items[next.id];
  const links = LINK_ORDER.filter((key) => project.links[key]);
  const shots = project.gallery?.length ? project.gallery : null;

  return (
    <article ref={root}>
      {/* ---------- Hero ---------- */}
      <header className="relative isolate overflow-hidden rounded-b-[2.5rem] bg-[linear-gradient(180deg,#2a6de0_0%,#4e94ee_45%,#8cc0f6_100%)] pt-32 pb-44 text-white sm:rounded-b-[4rem] sm:pt-40 sm:pb-56">
        <div aria-hidden className="js-reveal pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[12%] -left-[8%] w-[34vw] min-w-[280px]">
            <div data-cloud><Cloud seed={4} className="w-full opacity-70" /></div>
          </div>
          <div className="absolute -right-[10%] bottom-[8%] w-[42vw] min-w-[320px]">
            <div data-cloud><Cloud seed={14} puff={100} className="w-full opacity-90" /></div>
          </div>
        </div>

        <div className="container-page">
          <Link
            data-back
            href={ROUTES.section(locale, SECTION_IDS.projects)}
            className="js-reveal group glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors hover:bg-white hover:text-ink"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            {t.detail.back}
          </Link>

          <p data-eyebrow className="js-reveal mt-10 font-mono text-xs tracking-[0.2em] text-white/80 uppercase">
            {item.category} · {project.year}
          </p>
          <h1
            key={item.title}
            data-title
            className="js-reveal mt-4 max-w-5xl text-5xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
          >
            {item.title}
          </h1>
          <p data-intro className="js-reveal mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {item.description}
          </p>

          <dl className="glass mt-12 grid max-w-4xl gap-6 rounded-3xl p-6 sm:grid-cols-3 sm:p-8 [text-shadow:0_1px_12px_rgba(16,42,92,0.3)]">
            {[
              { label: t.detail.role, value: item.role },
              { label: t.detail.category, value: item.category },
              { label: t.detail.year, value: project.year },
            ].map((meta) => (
              <div key={meta.label} data-meta className="js-reveal">
                <dt className="font-mono text-[0.68rem] tracking-[0.18em] text-white/60 uppercase">{meta.label}</dt>
                <dd className="mt-2 text-sm leading-snug font-medium">{meta.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* ---------- Cover ---------- */}
      <div className="container-page relative z-10 -mt-28 sm:-mt-40">
        <div className="glass-frame rounded-[2.5rem] p-2 sm:p-3">
          <div data-cover className="overflow-hidden rounded-[2rem]">
            <div data-cover-inner>
              <ProjectCover project={project} title={item.title} className="aspect-[16/10] sm:aspect-[16/8]" sizes="100vw" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative isolate">
        {/* Colour for the glass chips and gallery frames lower on the page. */}
        <GlowBlobs
          blobs={[
            { className: "bottom-[18%] -left-[8%] size-[28rem]", color: project.palette[1], opacity: 0.4, duration: 24 },
            { className: "right-[-6%] bottom-[2%] size-[30rem]", color: "#d9f45a", opacity: 0.45, duration: 21, delay: -7 },
            { className: "bottom-[35%] left-[45%] size-[22rem]", color: project.palette[0], opacity: 0.25, duration: 28, delay: -12 },
          ]}
        />
        <div className="container-page space-y-24 py-24 sm:space-y-32 sm:py-32">
          {/* ---------- Overview ---------- */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
            <SectionLabel index="01">{t.detail.overview}</SectionLabel>
            <div>
              <p
                key={item.overview}
                data-overview
                className="text-2xl leading-[1.35] font-medium tracking-[-0.02em] text-ink sm:text-3xl lg:text-4xl"
              >
                {item.overview}
              </p>
              {links.length > 0 && (
                <div data-reveal className="mt-10 flex flex-wrap gap-3">
                  {links.map((key, i) => (
                    <a
                      key={key}
                      href={project.links[key]}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        "group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                        i === 0 ? "bg-ink text-white hover:bg-sky-deep" : "border border-ink/15 text-ink hover:border-ink",
                      )}
                    >
                      {t.links[key]}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ---------- What I built ---------- */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
            <SectionLabel index="02">{t.detail.features}</SectionLabel>
            <ol className="border-t border-ink/10">
              {item.features.map((feature, i) => (
                <li
                  key={feature}
                  data-reveal
                  className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-ink/10 py-6 sm:grid-cols-[5rem_1fr] sm:py-8"
                >
                  <span className="font-mono text-sm text-ink/35 transition-colors group-hover:text-sky-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base leading-relaxed text-ink/80 transition-transform duration-500 group-hover:translate-x-2 sm:text-lg">
                    {feature}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------- Stack ---------- */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
            <SectionLabel index="03">{t.detail.stack}</SectionLabel>
            <ul data-stack className="flex flex-wrap gap-3">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  data-chip
                  className="glass-light rounded-full px-4 py-2 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:text-base"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Gallery ---------- */}
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
            <SectionLabel index="04">{t.detail.gallery}</SectionLabel>
            <div>
              {shots ? (
                // Masonry columns so each screenshot keeps its own aspect ratio (phone, tablet or desktop).
                <div className="gap-4 sm:columns-2">
                  {shots.map((src, i) => (
                    <div key={src} data-shot className="glass-frame mb-4 break-inside-avoid overflow-hidden rounded-[2.25rem] p-2">
                      <Image
                        src={src}
                        alt={`${item.title} ${i + 1}`}
                        width={0}
                        height={0}
                        sizes="(min-width: 640px) 40vw, 90vw"
                        className="h-auto w-full rounded-[1.75rem]"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[0, 1].map((i) => (
                      <div key={i} data-shot className="glass-frame rounded-[2.25rem] p-2">
                        <ProjectCover
                          project={{ ...project, palette: i ? [project.palette[1], project.palette[0]] : project.palette }}
                          title={item.title}
                          className="aspect-[4/3] rounded-[1.75rem]"
                        />
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 font-mono text-xs tracking-[0.15em] text-ink/40 uppercase">{t.detail.galleryHint}</p>
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* ---------- Next project ---------- */}
      <Link
        data-next
        data-cursor="next"
        data-cursor-label={dict.cursor.next}
        href={ROUTES.project(locale, next.slug)}
        className="group relative block overflow-hidden bg-ink py-24 text-white sm:py-32"
      >
        <div className="container-page flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-lime uppercase">
              <span className="size-1.5 rounded-full bg-lime" />
              {t.detail.next}
            </p>
            <p
              key={nextItem.title}
              data-next-title
              className="mt-5 text-5xl leading-[1.05] font-semibold tracking-[-0.04em] transition-colors duration-500 group-hover:text-lime sm:text-7xl lg:text-8xl"
            >
              {nextItem.title}
            </p>
            <p className="mt-4 text-white/50">{nextItem.category}</p>
          </div>
          <div className="w-full max-w-md shrink-0 overflow-hidden rounded-3xl transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-[1.03]">
            <ProjectCover project={next} title={nextItem.title} className="aspect-[16/10]" sizes="(min-width: 1024px) 28rem, 90vw" />
          </div>
        </div>
      </Link>
    </article>
  );
}
