import type { Experience } from "@/types";

/** Newest first. Text lives in i18n/dictionaries under `experience.items`. */
export const EXPERIENCES: Experience[] = [
  {
    id: "devtify",
    company: "Devtify Technologies",
    start: "2025-11",
    end: null,
    tech: ["React 19", "React Native", "Expo", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Turborepo"],
  },
  {
    id: "beEarning",
    company: "Be Earning JSC",
    start: "2024-05",
    end: "2025-10",
    tech: ["React", "TypeScript", "Redux Toolkit", "Smart contracts", "Three.js", "Turborepo"],
  },
  {
    id: "freelance",
    company: "Freelance",
    start: "2023-08",
    end: "2024-09",
    tech: ["React", "TypeScript", "Material UI", "Redux Toolkit", "RTK Query", "Figma"],
  },
  {
    id: "fptSoftware",
    company: "FPT Software",
    start: "2022-08",
    end: "2022-12",
    tech: ["React", "CSS", "JavaScript"],
  },
];
