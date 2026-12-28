# Lundin Architects website

Static site for Lundin Architects LLC (lundinarchitects.com), built with Astro.

## Where things live
- `src/content/projects/*.md` — one file per project. Front matter holds the facts (title, category, status, location, year, cover, gallery, credits); the body is the description.
- `src/data/site.json` — firm info, home/About/Contact copy, Google title/description and service area.
- `src/data/services.json` — Services page copy. Projects opt into sections via their `services` field (service titles).
- `src/data/photo-descriptions.json` — alt text per photo path (written Dec 2026). `src/lib/photos.ts` adds the project name and a fallback for new uploads.
- `public/images/` — uploaded photos (one folder per project: `public/images/projects/<slug>/`).
- `.pages.yml` — Pages CMS config. Field names must stay in sync with `src/content.config.ts`.
- `src/styles/global.css` — all styling.

## Design ("Gallery" direction, chosen Dec 2026)
- White background, black type, photos carry the page. Font: Space Grotesk.
- Optional dark mode (header toggle, light by default). Use the color variables in `global.css` for new styles so both themes work.
- Keep the blue LA logo (`public/brand/la-mark.png`) unchanged.
- Logo blue `#53AADE` is an accent only (logo, active nav underline, arrows, lightbox hover). Under 10% of any page; never backgrounds or large areas.

## SEO (from the Dec 2026 audit)
- Every page has a unique title and description; project descriptions come from the first sentence(s) of the project text.
- Business details (ProfessionalService structured data) are in `src/layouts/Base.astro`. Only confirmed facts. Service area: Minnesota and Wisconsin.
- Keep the home photo headline "Architecture Rooted in Place." (Rick's choice); Google gets "Residential Architect Minneapolis" from the title tag.
- See `CHANGELOG.md` for what changed and what still needs Rick's approval.

## Rules
- The site owner (Rick) edits content through Pages CMS. Keep the content model simple and don't add required fields without updating `.pages.yml`.
- Residential work leads; commercial work stays available but less prominent.
- Projects page with no filter: new homes, then remodels (services include "Additions & Remodeling"), then commercial, then "In progress" last; `order` sorts within each group.
- Projects with no photos must still render (placeholders are built in).
- Project pages: desktop (>700px) uses the original layout — large main photo, text, then photo grid. Phones (≤700px) use the swipe slider with dots.
- Project slider on phones: landscape photos crop to fill a 4:3 frame; portrait photos (detected at build time) are never cropped.
- Old WordPress URLs (`/project/<slug>/`, `/about-us/`, `/contact-us/`) redirect via `astro.config.mjs`. Keep them.
- Sitemap: `@astrojs/sitemap` writes `/sitemap-index.xml` at build (old redirect URLs and 404 filtered out in `astro.config.mjs`); `public/robots.txt` points to it. New projects are included automatically.
- Copy theme (Dec 2026): "Architecture Rooted in Place. Designed for Living." All firm copy lives in `src/data/site.json`, from Rick's Dec 2026 document.
- Link previews use `public/og-image.jpg` (1200x630: Red Cedar Lake Home + LA logo, bottom left) on every page; tags live in `src/layouts/Base.astro`.
- Photos are optimized at build time (`scripts/optimize-images.mjs`): rotate, max 2000px, recompress. Never ask Rick to resize photos.
- Run `npm run build` before committing to confirm it builds.
