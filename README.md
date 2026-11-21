# Trần Phú Sơn — Portfolio

Personal portfolio of a Front-end Developer. Bilingual (EN / VI) one-page site with a sky-and-hills hero, scroll-driven GSAP animations, a custom cursor and a case-study page per project (`/[locale]/projects/[slug]`).

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · GSAP (ScrollTrigger, SplitText) · Lenis

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000 → redirects to /en or /vi
pnpm lint
pnpm build
```

Set `NEXT_PUBLIC_SITE_URL` once the site is deployed (used for canonical / Open Graph URLs).

## Project structure

```
src/
├── app/[locale]/        # root layout, home page, projects/[slug] detail pages, not-found
├── proxy.ts             # redirects "/" to /en or /vi (cookie → Accept-Language → en)
├── components/
│   ├── common/          # reusable pieces: Logo, PillButton, SectionHeading, Marquee, ProjectCover, LanguageSwitcher, CustomCursor
│   ├── layout/          # Header, Footer
│   ├── providers/       # SmoothScrollProvider (Lenis + GSAP ticker)
│   └── ui/              # shadcn/ui components
├── containers/
│   ├── home/            # page sections: hero, about, skills, experience, projects, contact
│   └── project-detail/  # case-study page
├── constants/           # data without text: experiences, projects, skills, socials, navigation, routes
├── i18n/                # locale config, dictionaries (en.json / vi.json), getDictionary, provider
├── hooks/               # useDictionary, useScrollTo, useMagnetic
├── configs/             # site config, GSAP setup, fonts
├── types/               # shared TypeScript types
└── utils/               # cn, formatYearMonth, localizedPath
```

## Editing content

- **Text** (both languages): `src/i18n/dictionaries/en.json` and `vi.json`. The build fails if `vi.json` is missing a key that `en.json` has.
- **Experience / projects / skills data** (dates, tech, links, slugs): `src/constants/`.
- **Project detail text** (overview, role, features) lives next to the card text under `projects.items.<id>` in the dictionaries.
- **Project screenshots:** put the image in `public/images/projects/` and set `image` on the project in `src/constants/projects.ts`, e.g. `image: "/images/projects/ims.webp"`. Add more for the detail page gallery with `gallery: ["/images/projects/ims-1.webp", ...]`. Projects without images show generated gradient covers.
- **Name, email, location:** `src/configs/site.config.ts`.

## Motion & accessibility

All animations live inside `gsap.matchMedia()` and only run when the visitor has not asked for reduced motion; with `prefers-reduced-motion: reduce` content is shown statically and Lenis falls back to native wheel scrolling. The horizontal project scroll is desktop-only (≥ 1024px); smaller screens get a stacked grid.

The custom cursor only runs on devices with a fine pointer that can hover (mouse / trackpad) and without reduced motion; touch devices keep their normal behaviour. Add `data-cursor="view"` and `data-cursor-label="…"` to any element to show the label bubble over it.
