import { cn } from "@/utils";

type HillProps = { className?: string };

const svgProps = {
  viewBox: "0 0 1440 420",
  preserveAspectRatio: "xMidYMax slice",
  "aria-hidden": true,
} as const;

export function HillFar({ className }: HillProps) {
  return (
    <svg {...svgProps} className={cn("h-full w-full", className)}>
      <defs>
        <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe9a4" />
          <stop offset="0.5" stopColor="#bfd46f" />
          <stop offset="1" stopColor="#a4c15a" />
        </linearGradient>
      </defs>
      <path
        fill="url(#hill-far)"
        d="M0 250 C 140 190 260 170 400 205 C 520 235 600 160 760 150 C 900 142 1000 215 1120 200 C 1250 185 1340 150 1440 170 L1440 420 L0 420 Z"
      />
    </svg>
  );
}

export function HillMid({ className }: HillProps) {
  return (
    <svg {...svgProps} className={cn("h-full w-full", className)}>
      <defs>
        <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8dc6a" />
          <stop offset="0.4" stopColor="#9ec045" />
          <stop offset="1" stopColor="#6f9a2c" />
        </linearGradient>
        <linearGradient id="hill-mid-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#f7ffd0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#hill-mid)"
        d="M0 300 C 180 250 300 225 470 255 C 640 285 760 230 930 235 C 1100 240 1210 290 1440 250 L1440 420 L0 420 Z"
      />
      <path
        fill="url(#hill-mid-light)"
        d="M0 300 C 180 250 300 225 470 255 C 640 285 760 230 930 235 C 1100 240 1210 290 1440 250 L1440 275 C 1210 315 1100 265 930 260 C 760 255 640 310 470 280 C 300 250 180 275 0 325 Z"
      />
    </svg>
  );
}

export function HillNear({ className }: HillProps) {
  return (
    <svg {...svgProps} className={cn("h-full w-full", className)}>
      <defs>
        <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c94c" />
          <stop offset="0.5" stopColor="#7ea434" />
          <stop offset="1" stopColor="#557f1f" />
        </linearGradient>
      </defs>
      <path
        fill="url(#hill-near)"
        d="M0 350 C 220 300 380 315 560 335 C 760 357 900 300 1080 305 C 1240 310 1340 340 1440 330 L1440 420 L0 420 Z"
      />
    </svg>
  );
}
