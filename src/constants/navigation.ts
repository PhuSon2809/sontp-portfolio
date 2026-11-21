import type { NavItem, SectionId } from "@/types";

export const SECTION_IDS = {
  hero: "top",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  contact: "contact",
} as const satisfies Record<string, SectionId | "top">;

export const NAV_ITEMS: NavItem[] = [
  { id: "about", labelKey: "about" },
  { id: "skills", labelKey: "skills" },
  { id: "experience", labelKey: "experience" },
  { id: "projects", labelKey: "projects" },
  { id: "contact", labelKey: "contact" },
];

/** Space kept above a section when scrolling to it (fixed header height). */
export const SCROLL_OFFSET = -88;
