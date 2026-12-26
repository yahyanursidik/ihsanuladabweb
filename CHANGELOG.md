# Changelog

## 0.3.0 - 2026-12-26

### Added

- Homepage in Indonesian, English, and Arabic, with right-to-left layout, hreflang
  links, and a share image for each language.
- Three plain answers about the nonprofit, the legal record, and governing organs (About page only).
- Illustrated house in which each room is a family program, and three rooms for the
  educator programs.
- English and Arabic summaries of the nine program pages, About, and Careers.
- Room illustration and foundation note on every program page. The same answers
  and the legal record on the About page.
- Folding sections on phones for the nine program pages, with one button to open all.
- Programs page (`/program/`) in three languages with search and visible audience choices,
  a program menu in the header, breadcrumbs, a contents bar on program pages, and a
  404 page.
- Vector hero scene for each program, About, and Careers, a vector emblem for each
  program, and a vector logo and favicon.
- `npm run check` for type checking and `npm run test:ui` for the browser checks.

### Changed

- One shared header, footer, and bottom navigation on every page.
- PKGQ is now one three-month program with four subjects, one certificate, and
  scholarship information, instead of a two-year program.
- Consultation buttons open WhatsApp with the program named instead of the link page.
- The homepage no longer lists the programs twice.
- Pages no longer use photos. The 27 old photos and the hero video were removed. Interface icons share one line weight.
- Upgraded Astro, Lucide, sharp, Playwright, and the Hallmark skill (1.1.0 to 2.0.0).
- Fonts are self-hosted instead of loaded from Google at view time.
- Canonical URLs use `www`, which the bare domain already redirects to.

### Removed

- Separate headers and footers of the inner pages, and about 8,000 lines of unused CSS.
- Previous homepage styles. The old hero video is no longer used by the homepage.

### Verification

- Production build: 40 pages. Browser checks: 195 cases, 39 routes at five widths.

## 0.2.0 - 2026-10-12

### Added

- Shared program overview, preparation, FAQ, and related-program components.
- Program catalogue search, audience filters, and empty-state recovery.
- Shared design guidance and automated responsive UI checks.

### Improved

- Responsive layout, heading hierarchy, contrast, and spacing across 12 pages.
- Compact homepage navigation and mobile bottom-navigation menus.
- About and Careers hero layouts using existing approved imagery.
- Program content, navigation, and Homebased Learning curriculum disclosures.

### Fixed

- Compressed Homebased Learning flowchart columns and inherited legacy layouts.
- Overlapping footers and shrinking brand marks across program pages.
- Misaligned program overview and guide gutters.
- Narrow tablet grids, nested panels, and keyboard menu behavior.

### Verification

- Production build: 12 routes generated successfully.
- Responsive checks: 96 cases across 12 routes and eight viewport widths passed.
- Additional localhost checks: 24 cases for HBL, HTA, and PKGQ passed.

## 0.1.0

- Existing website baseline before versioned UI/UX releases.
