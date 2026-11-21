import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";

import { ProjectCover } from "@/components/common/project-cover";
import type { Dictionary, Project, ProjectLinks } from "@/types";
import { cn } from "@/utils";

type ProjectCardProps = {
  project: Project;
  index: number;
  t: Dictionary["projects"];
  /** Detail page URL. */
  href: string;
  /** Label shown by the custom cursor while hovering the card. */
  cursorLabel: string;
  className?: string;
};

const LINK_ORDER: (keyof ProjectLinks)[] = ["live", "appStore", "googlePlay", "code"];

export function ProjectCard({ project, index, t, href, cursorLabel, className }: ProjectCardProps) {
  const item = t.items[project.id];
  const links = LINK_ORDER.filter((key) => project.links[key]);

  return (
    <article
      data-project
      data-cursor="view"
      data-cursor-label={cursorLabel}
      className={cn(
        "group glass-light relative flex flex-col overflow-hidden rounded-[2rem] p-3",
        className,
      )}
    >
      <ProjectCover
        project={project}
        title={item.title}
        className="aspect-[16/10] rounded-[1.5rem] lg:aspect-[16/9] pin-layout:aspect-[16/8]"
        sizes="(min-width: 1024px) 40vw, 90vw"
      />

      <div className="flex flex-1 flex-col p-4 sm:p-5 pin-layout:pb-4">
        <div className="flex items-center justify-between gap-4 font-mono text-[0.7rem] tracking-[0.12em] text-ink/45 uppercase">
          <span className="pin-layout:truncate">{item.category}</span>
          <span className="shrink-0">
            {String(index + 1).padStart(2, "0")} · {project.year}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem] pin-layout:text-xl">
          {/* Stretched link: the whole card opens the detail page. */}
          <Link href={href} data-cursor-passthrough className="after:absolute after:inset-0 after:rounded-[2rem] focus-visible:outline-none focus-visible:after:ring-3 focus-visible:after:ring-ring/50">
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground pin-layout:line-clamp-2">{item.description}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5 pin-layout:mt-4 pin-layout:[&>li:nth-child(n+5)]:hidden">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full border border-white/90 bg-white/60 px-2.5 py-1 text-xs text-ink/70">
              {tech}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-6 pin-layout:pt-4">
          {links.length === 0 ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-3.5 py-2 text-xs font-medium text-ink/50">
              <Lock className="size-3.5" />
              {t.private}
            </span>
          ) : (
            links.map((key) => (
              <a
                key={key}
                href={project.links[key]}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "group/link inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors",
                  key === links[0]
                    ? "bg-ink text-white hover:bg-sky-deep"
                    : "border border-ink/15 text-ink hover:border-ink",
                )}
              >
                {t.links[key]}
                <ArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ))
          )}
          <span
            aria-hidden
            className="pointer-events-none ml-auto inline-flex items-center gap-1 text-xs font-semibold text-sky-deep opacity-70 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 pin-layout:hidden"
          >
            {t.viewProject}
            <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
