import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/utils";

const variants = {
  lime: {
    root: "bg-lime text-ink hover:bg-lime-strong",
    knob: "bg-ink text-lime",
  },
  dark: {
    root: "bg-ink text-white hover:bg-ink-soft",
    knob: "bg-lime text-ink",
  },
  glass: {
    root: "border border-white/50 bg-sky-deep/45 text-white shadow-lg shadow-sky-deep/20 backdrop-blur-xl hover:bg-sky-deep/65",
    knob: "bg-white text-ink",
  },
} as const;

type PillButtonProps = {
  variant?: keyof typeof variants;
  size?: "sm" | "md";
  icon?: ReactNode;
  children: ReactNode;
} & ComponentProps<typeof Link>;

/**
 * Rounded CTA with a "toggle" knob on the right — the knob slides and the
 * arrow turns on hover.
 */
export function PillButton({
  variant = "lime",
  size = "md",
  icon,
  className,
  children,
  ...props
}: PillButtonProps) {
  const v = variants[variant];
  return (
    <Link
      className={cn(
        "group/pill relative inline-flex items-center gap-3 rounded-full font-semibold tracking-wide uppercase transition-colors duration-300 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        size === "md" ? "h-12 pr-1.5 pl-6 text-xs" : "h-10 pr-1 pl-4 text-[0.68rem]",
        v.root,
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden
        className={cn(
          "relative flex items-center rounded-full p-1 transition-all duration-500",
          size === "md" ? "h-9 w-16" : "h-8 w-14",
          variant === "dark" ? "bg-white/15" : "bg-ink/10",
        )}
      >
        <span
          className={cn(
            "grid aspect-square h-full place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover/pill:translate-x-[calc(100%+0.1rem)]",
            v.knob,
          )}
        >
          {icon ?? (
            <ArrowRight className="size-3.5 -rotate-45 transition-transform duration-500 group-hover/pill:rotate-0" />
          )}
        </span>
      </span>
    </Link>
  );
}
