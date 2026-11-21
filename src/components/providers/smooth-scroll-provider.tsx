"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

import { gsap, MOTION_QUERIES, ScrollTrigger } from "@/configs/gsap.config";
import { useDictionary } from "@/hooks";

/**
 * Re-computes ScrollTrigger positions on every Lenis scroll event, and after a
 * language switch (translated text changes section heights).
 */
function ScrollTriggerSync() {
  const { locale } = useDictionary();
  const lenis = useLenis(ScrollTrigger.update);
  // Path without the locale prefix: "/en/projects/ims" -> "/projects/ims".
  const page = usePathname().replace(/^\/[^/]+/, "") || "/";

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [locale]);

  // New page (not just a language switch): start at the top, unless a
  // "#section" hash will be handled by the page itself.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [page, lenis]);

  return null;
}

/** Lenis smooth scrolling driven by the GSAP ticker (one RAF loop for both). */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const reduced = window.matchMedia(MOTION_QUERIES.reduced).matches;
    let configured = false;

    const update = (time: number) => {
      const lenis = lenisRef.current?.lenis;
      if (!lenis) return;
      if (!configured) {
        configured = true;
        // Reduced motion: keep native wheel scrolling, no inertia.
        if (reduced) lenis.options.smoothWheel = false;
      }
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1 }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
