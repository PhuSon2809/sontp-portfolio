export const siteConfig = {
  name: "Trần Phú Sơn",
  shortName: "Phú Sơn",
  initials: "PS",
  role: "Front-end Developer",
  email: "tranphuson2809@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  /** Set NEXT_PUBLIC_SITE_URL once the site is deployed. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
