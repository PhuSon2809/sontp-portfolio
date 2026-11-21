"use client";

import { useRef } from "react";

import { gsap, MOTION_QUERIES, SplitText, useGSAP } from "@/configs/gsap.config";
import { cn } from "@/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

/** Eyebrow + title whose words slide up out of a mask when scrolled into view. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const trigger = { trigger: ref.current, start: "top 85%" };

        gsap.from("[data-eyebrow]", { autoAlpha: 0, x: -20, duration: 0.8, scrollTrigger: trigger });

        SplitText.create("[data-title]", {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.06,
              ease: "expo.out",
              scrollTrigger: trigger,
            }),
        });

        if (description) {
          gsap.from("[data-description]", {
            autoAlpha: 0,
            y: 24,
            delay: 0.25,
            scrollTrigger: trigger,
          });
        }
      });
    },
    { scope: ref, dependencies: [title], revertOnUpdate: true },
  );

  const dark = tone === "dark";

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span
        data-eyebrow
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase",
          dark ? "text-lime" : "text-sky-deep",
        )}
      >
        <span className={cn("size-1.5 rounded-full", dark ? "bg-lime" : "bg-sky-deep")} />
        {eyebrow}
      </span>
      <h2
        key={title}
        data-title
        className={cn(
          "max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl",
          dark ? "text-white" : "text-ink",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          data-description
          className={cn(
            "max-w-xl text-base leading-relaxed sm:text-lg",
            dark ? "text-white/60" : "text-muted-foreground",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
