"use client";

import { useEffect } from "react";

import { useScrollTo } from "@/hooks";

/**
 * Arriving at "/en#projects" from another page: wait until the sections have
 * set up their ScrollTriggers (pins change the page height), then glide there.
 */
export function SectionHashScroll() {
  const scrollTo = useScrollTo();

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = window.setTimeout(() => {
      scrollTo(id);
      history.replaceState(null, "", window.location.pathname);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [scrollTo]);

  return null;
}
