"use client";

import { Fragment, useRef, type ReactNode } from "react";

import { gsap, MOTION_QUERIES, ScrollTrigger, useGSAP } from "@/configs/gsap.config";
import { cn } from "@/utils";

type MarqueeProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  separator?: ReactNode;
  reverse?: boolean;
  /** Seconds for one full loop at rest. */
  duration?: number;
  className?: string;
};

/**
 * Infinite horizontal loop. Scrolling the page speeds it up, then it eases
 * back to its resting speed.
 */
export function Marquee<T>({
  items,
  renderItem,
  separator,
  reverse = false,
  duration = 40,
  className,
}: MarqueeProps<T>) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_QUERIES.motion, () => {
        const loop = gsap.fromTo(
          track.current,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
        );

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
            gsap
              .timeline({ overwrite: true })
              .to(loop, { timeScale: boost, duration: 0.15 })
              .to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out" });
          },
        });

        return () => st.kill();
      });
    },
    { scope: root },
  );

  // Render the list twice so translating by -50% loops seamlessly.
  const sequence = [...items, ...items];

  return (
    <div ref={root} className={cn("overflow-hidden", className)}>
      <div ref={track} className="flex w-max items-center will-change-transform">
        {sequence.map((item, i) => (
          <Fragment key={i}>
            <div aria-hidden={i >= items.length || undefined}>{renderItem(item)}</div>
            {separator}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
