"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

import { SCROLL_OFFSET } from "@/constants";

/** Smooth-scroll to a section id (falls back to native scrolling). */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      if (id === "top") {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: SCROLL_OFFSET, duration: 1.4 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + SCROLL_OFFSET, behavior: "smooth" });
      }
    },
    [lenis],
  );
}
