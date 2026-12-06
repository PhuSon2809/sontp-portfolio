export const siteConfig = {
  name: "Trần Phú Sơn",
  shortName: "Phú Sơn",
  initials: "PS",
  role: "Front-end Developer",
  email: "tranphuson2809@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  /** Photos under /public. */
  portrait: "/images/portrait-half.jpg",
  avatar: "/images/avatar-sea.jpg",
  /**
   * Absolute origin used for canonical URLs and link previews (Open Graph).
   * Order: NEXT_PUBLIC_SITE_URL (set it when you add a custom domain) →
   * the production domain Vercel exposes at build time → localhost.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;
