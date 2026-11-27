import type { Dictionary } from "@/i18n/get-dictionary";

export type { Dictionary };
export type { Locale } from "@/i18n/config";

/** "YYYY-MM" */
export type YearMonth = `${number}-${number}`;

export type SectionId = "about" | "skills" | "experience" | "projects" | "contact";

export type NavItem = {
  id: SectionId;
  labelKey: keyof Dictionary["nav"];
};

export type ExperienceId = keyof Dictionary["experience"]["items"];

export type Experience = {
  id: ExperienceId;
  company: string;
  start: YearMonth;
  /** `null` means the role is ongoing. */
  end: YearMonth | null;
  tech: string[];
};

export type ProjectId = keyof Dictionary["projects"]["items"];

export type ProjectLinks = {
  live?: string;
  code?: string;
  appStore?: string;
  googlePlay?: string;
};

export type Project = {
  id: ProjectId;
  /** URL segment of the detail page: /[locale]/projects/[slug] */
  slug: string;
  year: string;
  /** Path under /public. Leave empty to show the generated placeholder cover. */
  image?: string;
  /** Extra screenshots for the detail page gallery (paths under /public). */
  gallery?: string[];
  /** Two colours for the placeholder gradient. */
  palette: [string, string];
  tech: string[];
  links: ProjectLinks;
  featured?: boolean;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  /** Public verification page. */
  href: string;
};

export type SkillGroupId = keyof Dictionary["skills"]["groups"];

export type SkillGroup = {
  id: SkillGroupId;
  items: string[];
};

export type SocialLink = {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
};
