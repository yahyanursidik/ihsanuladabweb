# Design - Yayasan Pendidikan Ihsanul Adab

## Audience and Purpose

Families, adult learners, educators, and Islamic education institutions.
Help visitors understand the right learning path, compare programs, and prepare
an informed conversation with the team.

## Shared System

- Institutional editorial style with clear reading order and restrained motion.
- Green and gold express the foundation's identity. Use neutral, bright surfaces
  for practical information so long pages remain easy to read.
- Newsreader for display, IBM Plex Sans for body, IBM Plex Mono for small step
  numbers. Use the existing system fallbacks when web fonts are unavailable.
- Arabic uses Amiri for display and IBM Plex Sans Arabic for body. All fonts are
  self-hosted through the Astro Fonts API in `astro.config.mjs`.
- Keep letter spacing at zero. Use fixed type sizes with breakpoint changes.
- Tokens live in `tokens.css`. New colors must become named tokens.
- Controls have a visible keyboard focus state and at least 44px touch height.
- Use Lucide icons, visible radio choices for up to six options, and details/summary for FAQs.
- Use full-width sections and unframed content. Cards are reserved for repeated
  items and have a radius of no more than 8px.

## Page Families

- Home (Indonesian, English, Arabic): one house whose rooms are the family
  programs, then the educator programs, the learning steps, the legal record, and
  ways to take part. Three plain answers about the nonprofit come right after the
  hero. Do not list the programs a second time here.
- Programs (`/program/`, all languages): the searchable catalogue. This is the only
  full list. `/iapa/` and every `/program/` page lead back to it.
- Program (Indonesian): subject-specific hero and learning content, the program's
  room in the house with a short summary, preparation, practical questions,
  relevant next programs, and the foundation note.
- Program (English, Arabic): one template, `LocalProgram.astro`, that summarises the
  Indonesian page and links to it.
- About and careers: institutional story and contribution paths. About carries the
  same nonprofit answers and the legal record. Deed articles are not quoted.

Every page uses the same header, footer, and bottom navigation from
`src/components/site/`, styled in `src/styles/shell.css`. Do not add a header or
footer to a single page.

## Program Variants

- IAPA and home-based learning: calm green, family routines, practical guidance.
- The Father Project: grounded green, responsibility and family leadership.
- The Fitrah Journey: muted berry and blush with olive accents, muslimah audience.
- Ushuluna: olive and green, foundations and a clear sequence of study.
- HTA and IAIEE: blue accents, neutral surfaces, professional development and quality.
- PKGQ: green, careful recitation and child-appropriate teaching. One
  three-month period with four subjects; the facts live in `src/data/pkgq.ts`.
- DeenUp: cyan with green and gold, readable and approachable for teenagers.

## Languages

- Home exists at `/`, `/en/`, and `/ar/`. Its copy lives in `src/i18n/home.ts`;
  a change in one language needs the same change in the other two.
- Inner pages are full in Indonesian and summarised in English and Arabic. The
  summaries live in `src/i18n/programs.ts` and `src/i18n/site.ts`. They must not say
  anything the Indonesian page does not.
- Paths for all three languages come from `src/i18n/routes.ts`. Every page needs a
  version in each language so that the language switch and hreflang links work.
- Arabic is right to left. Use logical CSS properties, not left and right.

## Illustration

- Every picture on the site is vector. Do not add photos or generated bitmaps. The only
  bitmaps are the share images and the PNG logo, which other services require.
- Illustrations are inline SVG in `src/components/illustrations/`, drawn with
  the `--art-*` tokens. They show rooms and objects, never people, animals, or faces.
- Every room stands for a real program and links to it. The staff room, the
  recitation veranda, and the drafting table stand for the three educator programs.
  They appear on program pages and are not part of the house drawing. The sandals at the door
  stand for the family.

- Hero scenes (`scenes/`, shown through `HeroScene.astro`) show the world outside the room:
  tea terraces for The Father Project, the Bandung to Jakarta train for Ushuluna. The scene
  must not repeat the room drawing below it. Keep the left half quiet for the headline.
- Arabic pages mirror the scene. Letters, clocks, and ticks carry the class `keep`.
- `Emblem.astro` is the small sign of a program for lists and cards. It uses one or two
  objects from the hero scene on the program's color.
- Interface icons are Lucide with one line weight of 2, set in `shell.css`. Do not set
  another weight on a single icon, and do not use icons that show a face.
- The mark is `LogoMark.astro`. Do not redraw or recolor it.

## Navigation and Motion

- Content uses an 80rem outer measure, shared gutters, and 40-64px section spacing.
- Section headings use 28px on mobile and 36px on desktop; item headings use
  the body face at 18-20px. Long section headings should be shortened.
- Grids collapse according to the available reading width. A desktop grid must
  not leave long paragraphs in tracks narrower than 160px.
- Viewport-based gutters belong to full-width sections, not their nested panels.
- Overview and guide sections share the page gutter; do not reset the
  `.program-inner` overview container when clearing legacy inner wrappers.
- Multi-row footers keep closing statements above metadata. Metadata columns
  must not compress the brand or overlap navigation links.
- HBL flow steps occupy the full section width, in four desktop columns,
  two tablet columns, and a single mobile column.
- Navigation is one compact desktop row and a fixed bottom bar below 62rem. The
  desktop row opens a menu with all nine programs and ends with the contact button.
  The bottom bar holds home, programs, about, contact, and a menu for the rest.
- Every page below the homepage starts with a breadcrumb. Program pages keep a
  contents bar under the header while scrolling.
- On phones (up to 48rem) `SectionFolds.astro` folds the sections of the nine program
  pages under their headings. The first section stays open, and so does one marked
  `data-fold-open`; the overview, preparation,
  questions, and contact are never folded, and links open the section they point to.
  Without JavaScript everything is shown.
- `--ia-head` is the header height. Sticky parts and anchors must use it.
- Extended HBL curriculum details are native disclosures; their content remains
  available to keyboard and screen-reader users.

- Preserve bottom navigation on mobile. Account for device safe areas.
- Only one navigation disclosure is open at a time. Close on selection, outside
  click, and Escape. Restore focus to the menu trigger on Escape.
- Mark the current in-page destination while scrolling.
- Menus must fit within the viewport and remain scrollable on short screens.
- Honor reduced motion across all pages. Keep content available without JavaScript.

## Content and Media

- Write Indonesian that is concrete, respectful, and appropriate to each audience.
- Use existing facts for durations and ages. Do not invent prices, registration
  dates, certificates, partner logos, outcomes, or testimonials.
- Legal facts come only from `src/data/foundation.ts` and must match the deed, the
  ministerial decree, and the NIB. Do not claim a school licence: the NIB covers
  educational support activities only.
- Do not publish the legal documents or the tax number. The documents contain
  board members' national ID numbers.
- Direct current availability, terms, and fees to the administration team.
- Preserve the approved faceless imagery and modest dress. Use existing program
  imagery in the catalogue; avoid unrelated decoration.
- Consultation buttons use direct WhatsApp links with the program name prefilled,
  never the link page. The link page is only for registration forms. Opening a link does
  not send a message automatically.
