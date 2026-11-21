import { useId } from "react";

import { cn } from "@/utils";

type CloudProps = {
  className?: string;
  /** Changes the turbulence pattern so every cloud looks different. */
  seed?: number;
  /** Strength of the fluffy edge displacement. */
  puff?: number;
};

/**
 * A soft, realistic-looking cloud: a few white ellipses distorted by fractal
 * noise, with a blue-grey underside for volume.
 */
export function Cloud({ className, seed = 1, puff = 90 }: CloudProps) {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 600 320"
      className={cn("pointer-events-none overflow-visible", className)}
      aria-hidden
    >
      <defs>
        <filter id={`${id}-f`} x="-30%" y="-40%" width="160%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={puff} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={`${id}-s`} x="-30%" y="-40%" width="160%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="3" seed={seed + 7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={puff * 0.7} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f4f8fd" />
          <stop offset="1" stopColor="#d7e5f5" />
        </linearGradient>
      </defs>

      {/* body */}
      <g filter={`url(#${id}-f)`} fill={`url(#${id}-g)`}>
        <ellipse cx="300" cy="215" rx="250" ry="62" />
        <ellipse cx="205" cy="180" rx="115" ry="78" />
        <ellipse cx="320" cy="150" rx="135" ry="105" />
        <ellipse cx="430" cy="190" rx="110" ry="70" />
      </g>
      {/* underside shading */}
      <g filter={`url(#${id}-s)`} fill="#b9cde6" opacity="0.55">
        <ellipse cx="310" cy="245" rx="230" ry="30" />
      </g>
      {/* highlight */}
      <g filter={`url(#${id}-s)`} fill="#ffffff" opacity="0.9">
        <ellipse cx="300" cy="125" rx="90" ry="45" />
      </g>
    </svg>
  );
}
