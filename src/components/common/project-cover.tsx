import Image from "next/image";

import type { Project } from "@/types";
import { cn } from "@/utils";

type ProjectCoverProps = {
  project: Project;
  title: string;
  className?: string;
  sizes?: string;
};

/**
 * Shows the project screenshot when `project.image` is set, otherwise a
 * generated placeholder (gradient + browser frame + initials).
 */
export function ProjectCover({ project, title, className, sizes }: ProjectCoverProps) {
  const [from, to] = project.palette;

  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image
          src={project.image}
          alt={title}
          fill
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  const words = title.split(/[\s—-]+/).filter(Boolean);
  // Keep acronyms as-is ("IMS — …" -> "IMS"), otherwise take two initials.
  const initials = /^[A-Z0-9]{2,4}$/.test(words[0])
    ? words[0]
    : words
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

  return (
    <div
      role="img"
      aria-label={title}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* soft light blobs */}
      <div
        aria-hidden
        className="absolute -top-1/4 -right-1/4 size-3/4 rounded-full bg-white/25 blur-3xl transition-transform duration-700 group-hover:-translate-x-6"
      />
      <div
        aria-hidden
        className="absolute -bottom-1/3 -left-1/4 size-2/3 rounded-full bg-black/20 blur-3xl"
      />

      {/* mock browser window */}
      <div
        aria-hidden
        className="absolute inset-x-[10%] top-[16%] bottom-0 rounded-t-xl border border-white/30 bg-white/15 shadow-2xl backdrop-blur-md transition-transform duration-700 group-hover:-translate-y-2"
      >
        <div className="flex gap-1.5 border-b border-white/20 px-3 py-2.5">
          <span className="size-2 rounded-full bg-white/60" />
          <span className="size-2 rounded-full bg-white/40" />
          <span className="size-2 rounded-full bg-white/25" />
        </div>
        <div className="grid h-full grid-cols-[1fr_2fr] gap-3 p-4">
          <div className="space-y-2">
            <div className="h-2 w-3/4 rounded bg-white/50" />
            <div className="h-2 w-1/2 rounded bg-white/30" />
            <div className="h-2 w-2/3 rounded bg-white/30" />
          </div>
          <div className="relative rounded-lg bg-white/10">
            <span className="absolute inset-0 grid place-items-center text-5xl font-bold tracking-tighter text-white/80 sm:text-6xl">
              {initials}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
