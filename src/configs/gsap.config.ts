"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

gsap.defaults({ ease: "power3.out", duration: 1 });

/** Media query conditions shared by every animated section. */
export const MOTION_QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  /** Same as the `pin-layout:` CSS variant: room for a pinned horizontal scroller. */
  pinLayout: "(min-width: 1024px) and (min-height: 736px)",
  /** Everything else (phones, tablets, short laptop windows). */
  stackLayout: "(max-width: 1023px), (max-height: 735px)",
} as const;

/**
 * Adds the "no reduced motion" condition to every part of a media query list:
 * "(a), (b)" -> "(motion) and (a), (motion) and (b)".
 */
export function withMotion(query: string) {
  return query
    .split(",")
    .map((part) => `${MOTION_QUERIES.motion} and ${part.trim()}`)
    .join(", ");
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
