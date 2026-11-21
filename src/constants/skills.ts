import type { SkillGroup } from "@/types";

export const SKILL_GROUPS: SkillGroup[] = [
  { id: "core", items: ["JavaScript", "TypeScript", "React", "React Native", "Next.js", "React Router"] },
  { id: "ui", items: ["Tailwind CSS", "shadcn/ui", "Radix", "MUI", "Ant Design", "Framer Motion", "GSAP", "Three.js"] },
  { id: "state", items: ["Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form", "Zod"] },
  { id: "mobile", items: ["Expo", "NativeWind", "Reanimated", "Firebase", "OneSignal"] },
  { id: "tooling", items: ["Vite", "Turborepo", "Git", "CI/CD", "Jest", "Vitest", "Figma", "Postman"] },
  { id: "backend", items: ["Node.js", "Express.js", "MongoDB"] },
];

/** Two rows for the scrolling marquee. */
export const MARQUEE_ROWS: string[][] = [
  ["React", "TypeScript", "Next.js", "React Native", "Tailwind CSS", "shadcn/ui", "GSAP", "Three.js"],
  ["Expo", "Redux Toolkit", "TanStack Query", "Zustand", "Turborepo", "Vite", "Figma", "Node.js"],
];
