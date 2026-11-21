import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getProjectBySlug, PROJECTS, ROUTES } from "@/constants";
import { ProjectDetailContainer } from "@/containers/project-detail/project-detail-container";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

type Props = PageProps<"/[locale]/projects/[slug]">;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const item = dict.projects.items[project.id];
  return {
    title: `${item.title} — ${dict.meta.title}`,
    description: item.description,
    alternates: { canonical: ROUTES.project(locale, slug) },
  };
}

/** Shown only while an unlisted slug resolves (every real slug is prerendered). */
function DetailFallback() {
  return (
    <div className="h-[70svh] rounded-b-[2.5rem] bg-[linear-gradient(180deg,#2a6de0_0%,#4e94ee_45%,#8cc0f6_100%)] sm:rounded-b-[4rem]" />
  );
}

async function ProjectDetail({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  if (!getProjectBySlug(slug)) notFound();
  return <ProjectDetailContainer slug={slug} />;
}

// `params` is awaited inside <Suspense> so navigation stays instant (Cache Components).
export default function ProjectDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}
