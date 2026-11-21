import { siteConfig } from "@/configs/site.config";
import { cn } from "@/utils";

type LogoProps = { className?: string; showName?: boolean };

export function Logo({ className, showName = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid size-8 place-items-center rounded-lg bg-ink text-[0.7rem] font-bold tracking-tight text-lime">
        {siteConfig.initials}
      </span>
      {showName && (
        <span className="text-sm font-semibold tracking-[0.18em] whitespace-nowrap uppercase">
          {siteConfig.shortName}
        </span>
      )}
    </span>
  );
}
