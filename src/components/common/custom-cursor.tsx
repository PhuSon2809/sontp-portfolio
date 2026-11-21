"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { gsap, MOTION_QUERIES, useGSAP } from "@/configs/gsap.config";
import { useDictionary } from "@/hooks";

type Mode = "default" | "hover" | "label" | "hidden";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary";

/**
 * Work out what the cursor should look like over `target`:
 * - inside an element with `data-cursor` → round label bubble ("View", "Next")
 * - over a link / button → enlarged ring
 * A link marked `data-cursor-passthrough` (e.g. a stretched card link) keeps
 * its parent's label instead of switching to the ring.
 */
function resolveMode(target: Element | null): { mode: Mode; label?: string } {
  if (!target) return { mode: "default" };
  const labeled = target.closest<HTMLElement>("[data-cursor]");
  const interactive = target.closest<HTMLElement>(INTERACTIVE);

  const ownInteractive =
    interactive &&
    interactive !== labeled &&
    !interactive.hasAttribute("data-cursor-passthrough");

  if (ownInteractive) return { mode: "hover" };
  if (labeled) return { mode: "label", label: labeled.dataset.cursorLabel };
  return { mode: "default" };
}

/** Dot + trailing ring that blend with the page, and a lime label bubble. */
export function CustomCursor() {
  const { dict } = useDictionary();
  const root = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState(dict.cursor.view);
  const pathname = usePathname();
  /** Re-checks what is under the (unmoved) pointer — set inside the GSAP context. */
  const recheck = useRef<(() => void) | null>(null);

  // The page under the pointer changed without the mouse moving.
  useEffect(() => {
    const id = requestAnimationFrame(() => recheck.current?.());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${MOTION_QUERIES.motion} and (hover: hover) and (pointer: fine)`, () => {
        const q = gsap.utils.selector(root);
        const [dot] = q("[data-cursor-dot]");
        const [ring] = q("[data-cursor-ring]");
        const [bubble] = q("[data-cursor-bubble]");
        if (!dot || !ring || !bubble) return;

        const html = document.documentElement;
        html.classList.add("has-custom-cursor");
        gsap.set([dot, ring, bubble], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
        gsap.set(bubble, { scale: 0 });

        const follow = (el: Element, duration: number) => ({
          x: gsap.quickTo(el, "x", { duration, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration, ease: "power3.out" }),
        });
        const dotTo = follow(dot, 0.1);
        const ringTo = follow(ring, 0.45);
        const bubbleTo = follow(bubble, 0.3);

        let mode: Mode = "hidden";
        let pressed = false;
        let last: { x: number; y: number } | null = null;

        const apply = (next: Mode) => {
          const press = pressed ? 0.8 : 1;
          gsap.to(dot, { autoAlpha: next === "hidden" ? 0 : 1, scale: next === "default" ? press : 0, duration: 0.3 });
          gsap.to(ring, {
            autoAlpha: next === "hidden" ? 0 : 1,
            scale: (next === "hover" ? 1.8 : next === "label" ? 0.4 : 1) * press,
            duration: 0.45,
            ease: "power3.out",
          });
          gsap.to(bubble, {
            autoAlpha: next === "label" ? 1 : 0,
            scale: next === "label" ? press : 0,
            duration: 0.45,
            ease: next === "label" ? "back.out(2)" : "power3.out",
          });
        };

        const setMode = (next: Mode, force = false) => {
          if (next === mode && !force) return;
          mode = next;
          apply(next);
        };

        const update = (target: Element | null) => {
          const next = resolveMode(target);
          if (next.mode === "label") setLabel(next.label ?? dict.cursor.view);
          setMode(next.mode);
        };

        // Scrolling or navigating moves content under a still pointer.
        let frame = 0;
        const recheckUnderPointer = () => {
          if (!last || mode === "hidden") return;
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => {
            if (last) update(document.elementFromPoint(last.x, last.y));
          });
        };
        recheck.current = recheckUnderPointer;

        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          last = { x: e.clientX, y: e.clientY };
          if (mode === "hidden") {
            // Jump into place instead of sliding in from the corner.
            gsap.set([dot, ring, bubble], { x: e.clientX, y: e.clientY });
          }
          dotTo.x(e.clientX);
          dotTo.y(e.clientY);
          ringTo.x(e.clientX);
          ringTo.y(e.clientY);
          bubbleTo.x(e.clientX);
          bubbleTo.y(e.clientY);

          update(e.target as Element | null);
        };
        const onLeave = () => setMode("hidden");
        const onDown = () => {
          pressed = true;
          apply(mode);
        };
        const onUp = () => {
          pressed = false;
          apply(mode);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        html.addEventListener("pointerleave", onLeave);
        window.addEventListener("blur", onLeave);
        window.addEventListener("scroll", recheckUnderPointer, { passive: true });

        return () => {
          cancelAnimationFrame(frame);
          recheck.current = null;
          window.removeEventListener("scroll", recheckUnderPointer);
          html.classList.remove("has-custom-cursor");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          html.removeEventListener("pointerleave", onLeave);
          window.removeEventListener("blur", onLeave);
        };
      });
    },
    { scope: root },
  );

  return (
    // `contents` wrapper: each layer is its own fixed element in the root
    // stacking context, which mix-blend-mode needs to blend with the page.
    <div ref={root} aria-hidden className="contents">
      {/* Blended layer: inverts whatever is underneath, so it reads on sky, light and dark sections. */}
      <div className="pointer-events-none fixed inset-0 z-[100] hidden mix-blend-difference fine-pointer:block">
        <div data-cursor-dot className="invisible absolute top-0 left-0 size-2 rounded-full bg-white" />
        <div data-cursor-ring className="invisible absolute top-0 left-0 size-10 rounded-full border-[1.5px] border-white" />
      </div>
      <div className="pointer-events-none fixed inset-0 z-[100] hidden fine-pointer:block">
        <div
          data-cursor-bubble
          className="invisible absolute top-0 left-0 grid size-24 place-items-center rounded-full bg-lime text-xs font-bold tracking-[0.18em] text-ink uppercase shadow-[0_10px_40px_-10px_rgba(0,0,0,0.4)]"
        >
          {label}
        </div>
      </div>
    </div>
  );
}
