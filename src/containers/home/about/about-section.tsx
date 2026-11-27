"use client";

import { ArrowUpRight, Award, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { siteConfig } from "@/configs/site.config";
import { CERTIFICATIONS, SECTION_IDS } from "@/constants";
import { useDictionary } from "@/hooks";

/** "First sentence. The rest…" -> ["First sentence.", "The rest…"] */
function splitLead(text: string): [string, string] {
  const end = text.indexOf(". ");
  if (end === -1) return [text, ""];
  return [text.slice(0, end + 1), text.slice(end + 2)];
}

export function AboutSection() {
  const { dict } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const t = dict.about;
  const [lead, rest] = splitLead(t.statement);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        const trigger = { trigger: q("[data-copy]"), start: "top 78%" };

        gsap.from(q("[data-eyebrow]"), { autoAlpha: 0, x: -20, scrollTrigger: trigger });

        // Lead sentence: each line slides up out of a mask, then stays fully readable.
        const leadSplit = SplitText.create(q("[data-lead]"), {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 1.2,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: trigger,
            }),
        });

        gsap.from(q("[data-rest], [data-goal]"), {
          autoAlpha: 0,
          y: 24,
          duration: 1,
          stagger: 0.12,
          delay: 0.35,
          scrollTrigger: trigger,
        });

        // Photo: the frame wipes open, the picture settles from a zoom.
        const photo = gsap.timeline({ scrollTrigger: { trigger: q("[data-photo]"), start: "top 80%" } });
        photo
          .fromTo(
            q("[data-photo-clip]"),
            { clipPath: "inset(100% 0% 0% 0% round 1.75rem)" },
            { clipPath: "inset(0% 0% 0% 0% round 1.75rem)", duration: 1.4, ease: "expo.inOut" },
          )
          .from(q("[data-photo-img]"), { scale: 1.3, duration: 1.8, ease: "expo.out" }, 0.2)
          .from(q("[data-badge]"), {
            autoAlpha: 0,
            y: 30,
            scale: 0.9,
            duration: 0.9,
            stagger: 0.12,
            ease: "back.out(1.6)",
          }, 0.8);

        // Gentle parallax while scrolling past.
        gsap.fromTo(
          q("[data-photo-parallax]"),
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: q("[data-photo]"), start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // Stat and certificate cards have a CSS transform transition for hover, so use fromTo:
        // with `from`, a re-run (Strict Mode, locale switch) could lock a mid-transition offset in.
        gsap.fromTo(
          q("[data-stat]"),
          { y: 60, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: q("[data-stats]"), start: "top 85%" },
          },
        );

        gsap.fromTo(
          q("[data-cert]"),
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: q("[data-certs]"), start: "top 88%" },
          },
        );

        // Count the numbers up from zero, writing into React's own text node.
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

        return () => leadSplit.revert();
      });
    },
    { scope: root, dependencies: [t.statement], revertOnUpdate: true },
  );

  return (
    <section ref={root} id={SECTION_IDS.about} className="relative isolate overflow-hidden bg-mist py-24 sm:py-32">
      <GlowBlobs
        blobs={[
          { className: "top-[5%] -left-[10%] size-[32rem]", color: "#5fa4f2", opacity: 0.55, duration: 26 },
          { className: "bottom-[12%] right-[5%] size-[26rem]", color: "#d9f45a", opacity: 0.6, duration: 20, delay: -6 },
          { className: "top-[40%] left-[30%] size-[22rem]", color: "#67e8f9", opacity: 0.3, duration: 30, delay: -12 },
        ]}
      />

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* ---------- Photo ---------- */}
          <div data-photo className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="glass-light rounded-[2.25rem] p-2.5">
              <div data-photo-clip className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sky-soft">
                <div data-photo-parallax className="absolute -inset-y-[8%] inset-x-0">
                  <div data-photo-img className="relative size-full">
                    <Image
                      src={siteConfig.portrait}
                      alt={siteConfig.name}
                      fill
                      sizes="(min-width: 1024px) 34vw, (min-width: 640px) 28rem, 90vw"
                      className="object-cover object-[50%_30%]"
                    />
                  </div>
                </div>
                {/* soft fade so the badges read on top of the photo */}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
            </div>

            <div
              data-badge
              className="glass-light absolute -bottom-5 left-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-ink sm:-left-5"
            >
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-lime-strong opacity-75" />
                <span className="relative size-2 rounded-full bg-lime-strong" />
              </span>
              {dict.hero.badge}
            </div>
            <div
              data-badge
              className="glass-tint absolute top-6 right-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white sm:-right-5"
            >
              <MapPin className="size-3.5 text-lime" />
              {dict.hero.roleCard.location}
            </div>
          </div>

          {/* ---------- Copy ---------- */}
          <div data-copy>
            <span
              data-eyebrow
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-sky-deep uppercase"
            >
              <span className="size-1.5 rounded-full bg-sky-deep" />
              {t.eyebrow}
            </span>

            <p
              key={lead}
              data-lead
              className="mt-6 text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {lead}
            </p>

            {rest && (
              <p data-rest className="mt-6 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
                {rest}
              </p>
            )}

            <p
              data-goal
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink"
            >
              <Sparkles className="size-4" />
              {t.goal}
            </p>
          </div>
        </div>

        {/* ---------- Stats ---------- */}
        <div data-stats className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-24 lg:grid-cols-4">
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
              <p className="mt-3 text-sm text-ink/60">{stat.label}</p>
              <span
                aria-hidden
                className="absolute -right-6 -bottom-6 size-24 rounded-full bg-lime/0 blur-2xl transition-colors duration-500 group-hover:bg-lime/60"
              />
            </div>
          ))}
        </div>

        {/* ---------- Certifications ---------- */}
        <div data-certs className="mt-16 lg:mt-20">
          <h3 className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-ink/50 uppercase">
            <Award className="size-4 text-sky-deep" />
            {t.certifications.title}
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} data-cert>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass-light flex h-full flex-col rounded-3xl p-5 transition-transform duration-500 hover:-translate-y-1 sm:p-6"
                >
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-ink/45 uppercase">
                    {t.certifications.platform} · {cert.year}
                  </span>
                  <span className="mt-3 text-base leading-snug font-semibold text-balance text-ink">{cert.title}</span>
                  <span className="mt-1 text-sm text-ink/60">{cert.issuer}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sky-deep">
                    {t.certifications.verify}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
