import type { CSSProperties } from "react";

import { cn } from "@/utils";

export type GlowBlob = {
  /** Position and size, e.g. "top-[10%] -left-[10%] size-[40rem]". */
  className: string;
  color: string;
  /** Seconds for one drift loop; different values keep blobs out of sync. */
  duration?: number;
  delay?: number;
  opacity?: number;
};

type GlowBlobsProps = {
  blobs: GlowBlob[];
  className?: string;
};

/**
 * Soft blurred colour fields that give glass panels something to refract.
 * Place inside a `relative isolate` parent; blobs sit at z-index -10.
 * Drift is CSS-only and stops for reduced-motion users.
 */
export function GlowBlobs({ blobs, className }: GlowBlobsProps) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      {blobs.map((blob, i) => (
        <span
          key={i}
          className={cn(
            "absolute rounded-full blur-[56px] will-change-transform motion-safe:animate-blob",
            blob.className,
          )}
          style={
            {
              backgroundColor: blob.color,
              opacity: blob.opacity ?? 0.55,
              "--blob-duration": `${blob.duration ?? 22}s`,
              animationDelay: `${blob.delay ?? 0}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
