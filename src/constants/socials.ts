import { siteConfig } from "@/configs/site.config";
import type { SocialLink } from "@/types";

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/PhuSon2809" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/phusondeve/" },
  { id: "email", label: "Email", href: `mailto:${siteConfig.email}` },
];
