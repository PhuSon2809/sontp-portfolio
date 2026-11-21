"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useRef, useState } from "react";

import { GlowBlobs } from "@/components/common/glow-blobs";
import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { siteConfig } from "@/configs/site.config";
import { SECTION_IDS, SOCIAL_LINKS } from "@/constants";
import { useDictionary, useMagnetic } from "@/hooks";

export function ContactSection() {
  const { dict } = useDictionary();
  const root = useRef<HTMLElement>(null);
  const magnetic = useMagnetic<HTMLAnchorElement>(0.3);
  const [copied, setCopied] = useState(false);
  const t = dict.contact;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        const split = SplitText.create(q("[data-heading]"), { type: "words,chars", mask: "words" });
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%" } });
        tl.from(q("[data-eyebrow]"), { autoAlpha: 0, y: 20, duration: 0.8 })
          .from(split.chars, { yPercent: 110, duration: 1, stagger: 0.015, ease: "expo.out" }, "-=0.5")
          .from(q("[data-fade]"), { autoAlpha: 0, y: 30, stagger: 0.1, duration: 0.9 }, "-=0.6");

        // Background glow follows the scroll for a bit of depth.
        gsap.fromTo(
          q("[data-glow]"),
          { yPercent: 30 },
          { yPercent: -30, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } },
        );

        return () => split.revert();
      });
    },
    { scope: root, dependencies: [t.heading], revertOnUpdate: true },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      ref={root}
      id={SECTION_IDS.contact}
      className="relative isolate overflow-hidden bg-ink py-28 text-white sm:py-40"
    >
      <div
        data-glow
        aria-hidden
        className="absolute inset-x-0 -bottom-1/2 -z-10 mx-auto h-[80%] w-[120%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(95,164,242,0.55),rgba(42,109,224,0.15)_45%,transparent_70%)]"
      />
      <GlowBlobs
        blobs={[
          { className: "bottom-[8%] left-[12%] size-[22rem]", color: "#d9f45a", opacity: 0.22, duration: 22 },
          { className: "right-[10%] bottom-[18%] size-[24rem]", color: "#5fa4f2", opacity: 0.4, duration: 26, delay: -9 },
        ]}
      />

      <div className="container-page flex flex-col items-center text-center">
        <span
          data-eyebrow
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-lime uppercase"
        >
          <span className="size-1.5 rounded-full bg-lime" />
          {t.eyebrow}
        </span>

        <h2
          key={t.heading}
          data-heading
          className="mt-6 max-w-5xl text-5xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
        >
          {t.heading}
        </h2>

        <p data-fade className="mt-8 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
          {t.description}
        </p>

        {/* Smoked-glass panel holding every way to get in touch. */}
        <div data-fade className="glass-dark mt-12 flex w-full max-w-2xl flex-col items-center gap-8 rounded-[2rem] p-6 sm:p-10">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <a
              ref={magnetic}
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex items-center gap-4 rounded-full bg-lime py-2 pr-2 pl-7 text-base font-semibold text-ink transition-colors hover:bg-white"
            >
              <Mail className="size-5" />
              {t.emailCta}
              <span className="grid size-12 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 font-mono text-sm text-white/80 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
              aria-live="polite"
            >
              {copied ? <Check className="size-4 text-lime" /> : <Copy className="size-4" />}
              {copied ? t.copied : siteConfig.email}
            </button>
          </div>

          <div className="flex w-full flex-col items-center gap-4 border-t border-white/10 pt-8">
            <p className="font-mono text-xs tracking-[0.2em] text-white/40 uppercase">{t.socials}</p>
            <ul className="flex flex-wrap justify-center gap-3">
              {SOCIAL_LINKS.filter((s) => s.id !== "email").map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    {s.label}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
