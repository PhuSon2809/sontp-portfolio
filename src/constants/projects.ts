import type { Project } from "@/types";

/**
 * Text lives in i18n/dictionaries under `projects.items`.
 * To use a real screenshot, drop it into /public/images/projects and set `image`,
 * e.g. image: "/images/projects/ims.webp". Without it a gradient cover is drawn.
 * `gallery` takes more screenshots for the detail page the same way.
 */
export const PROJECTS: Project[] = [
  {
    id: "ims",
    slug: "ims",
    year: "2025",
    palette: ["#1E3A8A", "#38BDF8"],
    image: "/images/projects/ims/login.png",
    tech: ["React 19", "React Router 7", "TypeScript", "shadcn/ui", "TanStack Query", "Turborepo"],
    links: {},
    featured: true,
  },
  {
    id: "eraKids",
    slug: "era-kids",
    year: "2026",
    palette: ["#F97316", "#FACC15"],
    image: "/images/projects/era-kids/ipad-1.jpg",
    gallery: [
      "/images/projects/era-kids/ipad-2.jpg",
      "/images/projects/era-kids/ipad-3.jpg",
      "/images/projects/era-kids/phone-1.jpg",
      "/images/projects/era-kids/phone-2.jpg",
      "/images/projects/era-kids/phone-3.jpg",
    ],
    tech: ["React Native", "Expo", "NativeWind", "Reanimated", "Rive", "Firebase"],
    links: {
      appStore: "https://apps.apple.com/vn/app/era-kids/id6748945785",
      live: "https://admin.erakids.io/",
    },
    featured: true,
  },
  {
    id: "artifyDesign",
    slug: "artify-design",
    year: "2026",
    palette: ["#1C1917", "#D6C4A8"],
    image: "/images/projects/artify-design/home.jpg",
    gallery: [
      "/images/projects/artify-design/work.jpg",
      "/images/projects/artify-design/filter.jpg",
      "/images/projects/artify-design/lightbox.jpg",
      "/images/projects/artify-design/dark-home.jpg",
      "/images/projects/artify-design/detail-takahiro.jpg",
      "/images/projects/artify-design/grid-layout.jpg",
      "/images/projects/artify-design/mobile-home.jpg",
      "/images/projects/artify-design/mobile-work.jpg",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Framer Motion"],
    links: {
      live: "https://artify-design.vercel.app/",
      code: "https://github.com/PhuSon2809/artify-design",
    },
  },
  {
    id: "metanodeApp",
    slug: "metanode-app",
    year: "2024",
    palette: ["#4C1D95", "#22D3EE"],
    tech: ["React", "TypeScript", "Redux Toolkit", "Smart contracts", "Turborepo"],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.metanode.main",
      code: "https://github.com/Be-Earning/metanode-app",
    },
    featured: true,
  },
  {
    id: "web3Ecommerce",
    slug: "web3-ecommerce",
    year: "2024",
    palette: ["#0F766E", "#A3E635"],
    tech: ["React", "TypeScript", "Redux Toolkit", "Smart contracts"],
    links: { code: "https://github.com/Be-Earning/E-commerce" },
  },
  {
    id: "fiAi",
    slug: "fi-ai",
    year: "2024",
    palette: ["#111827", "#6366F1"],
    tech: ["React", "Three.js", "CSS"],
    links: { live: "https://fi.ai/", code: "https://github.com/Be-Earning/Fi-AI" },
  },
  {
    id: "alterResult",
    slug: "alter-result",
    year: "2024",
    palette: ["#9D174D", "#FDA4AF"],
    tech: ["React", "TypeScript", "Material UI", "RTK Query", "PayPal"],
    links: { code: "https://github.com/PhuSon2809/Alter-Result-Customer" },
  },
  {
    id: "mbkc",
    slug: "mbkc",
    year: "2023",
    palette: ["#B45309", "#FDE68A"],
    tech: ["React", "TypeScript", "Material UI", "Redux Toolkit"],
    links: {
      live: "https://mbkc.vercel.app/",
      code: "https://github.com/MBKC-Ordering-Management-System/MBKC_WebApplication",
    },
  },
  {
    id: "faTraining",
    slug: "fa-training-program",
    year: "2022",
    palette: ["#1D4ED8", "#F472B6"],
    tech: ["React", "CSS", "JavaScript"],
    links: { code: "https://github.com/PhuSon2809/fa-trainingprogram-system" },
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

/** The project after `slug`, wrapping around to the first one. */
export function getNextProject(slug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
