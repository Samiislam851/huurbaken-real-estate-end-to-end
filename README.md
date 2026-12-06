# Huurbaken

Bilingual (English / Dutch) website for **Huurbaken**, a fictional German company that buys rented
residential property — houses, apartments, buildings and portfolios — directly from their owners,
tenants and leases included.

Visitors can learn how it works and check whether their property is a fit. Owners create an account to
submit a property. Staff and administrators work the leads from a role-based dashboard.

---

## Brand identity

### Logo and favicon files

| Asset | File | Use |
| --- | --- | --- |
| <img src="public/assets/images/logo.svg" width="40" alt="Logo"> **Logo (mark)** — SVG | [`public/assets/images/logo.svg`](public/assets/images/logo.svg) | Header, footer, light backgrounds |
| **Logo, white** — SVG | [`public/assets/images/logo-white.svg`](public/assets/images/logo-white.svg) | Dark backgrounds (Deep Navy, photos) |
| <img src="public/favicon.svg" width="40" alt="Favicon"> **Favicon** — SVG | [`public/favicon.svg`](public/favicon.svg) | Browser tab (modern browsers) |
| **Favicon** — ICO (16, 32, 48 px) | [`public/favicon.ico`](public/favicon.ico) | Older browsers, bookmarks |
| **Favicon** — PNG 32×32 | [`public/favicon-32x32.png`](public/favicon-32x32.png) | Fallback tab icon |
| **Apple touch icon** — PNG 180×180 | [`public/apple-touch-icon.png`](public/apple-touch-icon.png) | iOS home screen |

The favicons are the white mark on a rounded Brand Blue square, so they stay legible on both light and dark
browser tabs. They are linked in [`src/app/[lang]/layout.tsx`](src/app/%5Blang%5D/layout.tsx).

**Wordmark.** "HUURBAKEN" is live text, not an image: **Saira Semi Condensed ExtraBold (800)**, uppercase,
wide letter-spacing, in Brand Blue `#2355A0`, placed to the right of the mark (header and login pages). On
dark backgrounds it is white: the footer uses mixed-case semibold, the admin sidebar uppercase bold.

### Colour palette

Defined in [`tailwind.config.mjs`](tailwind.config.mjs) as `brand`, `brandLight`, `brandDark` and `brandPale`.

| Name | Tailwind token | HEX | RGB | Used for |
| --- | --- | --- | --- | --- |
| **Brand Blue** | `brand` | `#2355A0` | 35, 85, 160 | Logo, top bar, accents, links, default button hover |
| **Sky Blue** | `brandLight` | `#4EADF2` | 78, 173, 242 | Buttons, decorative lines and icons on dark backgrounds |
| **Deep Navy** | `brandDark` | `#102C57` | 16, 44, 87 | Dark sections, footer, admin sidebar |
| **Pale Blue** | `brandPale` | `#EEF4FB` | 238, 244, 251 | Light section backgrounds, cards |
| **White** | — | `#FFFFFF` | 255, 255, 255 | Page background, text on dark |
| **Ink** | — | `#1F2937` | 31, 41, 55 | Body text and headings (daisyUI light theme) |

The admin dashboard adds Tailwind's neutral **slate** scale for a calmer working surface — `#F8FAFC` page
background, `#E2E8F0` borders, `#64748B` secondary text, `#0F172A` primary text — and sky / indigo / amber /
emerald / rose / slate badges for lead statuses.

**Contrast** (WCAG 2.1, minimum 4.5:1 for normal text, 3:1 for large text):

| Combination | Ratio | Result |
| --- | --- | --- |
| Ink `#1F2937` on White | 14.68 : 1 | Pass (AAA) |
| White on Deep Navy `#102C57` | 13.82 : 1 | Pass (AAA) |
| White on Brand Blue `#2355A0` | 7.30 : 1 | Pass (AAA) |
| Brand Blue on White | 7.30 : 1 | Pass (AAA) |
| Brand Blue on Pale Blue | 6.59 : 1 | Pass (AA) |
| Deep Navy on Sky Blue `#4EADF2` | 5.65 : 1 | Pass (AA) |
| White on Sky Blue | 2.45 : 1 | **Fails** — large decorative use only; use Deep Navy or Brand Blue for text on Sky Blue |

### Typography

| Role | Font | Notes |
| --- | --- | --- |
| **Everything** — headings, body, UI, wordmark | **Saira Semi Condensed** ([Google Fonts](https://fonts.google.com/specimen/Saira+Semi+Condensed), SIL Open Font License) | Loaded with `next/font`, so it is self-hosted and never requested from Google at runtime. Weights 100–900 are available; the site uses 400 (body), 500, 600, 700 (headings) and 800 (wordmark). CSS variable `--font-saira`, Tailwind class `font-Saira`. |
| Lead references in the admin (e.g. `HB-2026-00042`) | System monospace (`ui-monospace`) | Tailwind `font-mono`; nothing to install |

---

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 + daisyUI 4 · PostgreSQL + Prisma 7 ·
NextAuth 4 (credentials, signed access + refresh tokens) · Zod · Argon2id password hashing · Yarn 1.

## Features

- **Public site** in English and Dutch (`/en`, `/nl`) with language detection and a language switch that
  keeps you on the same page; sitemap, `robots.txt` and hreflang alternates.
- **Eligibility check** that works without an account.
- **Owner accounts** — register and sign in; a session that renews itself silently.
- **Admin dashboard** (`/admin`) for staff and administrators — lead pipeline, lead detail with internal
  notes and status history, assignment, and user and role management.
- **Role-based access** — roles `OWNER`, `STAFF`, `ADMIN`; every check uses permission keys stored in the
  database, and is enforced in the route proxy, on every admin page and in every admin API call.
- **Property submission form** with file uploads — in progress.

## Getting started

**Requirements:** Node.js 20+, Yarn 1, and a PostgreSQL database (a free [Neon](https://neon.tech) project
works).

```bash
yarn install                # also generates the Prisma client
cp .env.example .env.local  # then fill in the values — see the comments in the file
yarn db:deploy              # create the tables, roles and permissions
yarn db:seed                # create the admin account from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD
yarn dev                    # http://localhost:3000
```

Generate the secrets with `openssl rand -base64 32` (`NEXTAUTH_SECRET`) and `openssl rand -base64 48`
(`AUTH_ACCESS_TOKEN_SECRET`, `AUTH_REFRESH_TOKEN_SECRET` — use two different values). With Neon, use the
pooled connection for `DATABASE_URL` and the direct connection for `DIRECT_URL`.

Open `/en/login` and sign in with the seeded admin to reach `/en/admin`. New sign-ups become owners.

### Scripts

| Command | What it does |
| --- | --- |
| `yarn dev` | Start the development server |
| `yarn build` / `yarn start` | Production build / run it |
| `yarn lint` | ESLint |
| `yarn db:deploy` | Apply migrations (production-safe) |
| `yarn db:migrate` | Create and apply a new migration while developing |
| `yarn db:seed` | Create the admin account |
| `yarn db:studio` | Browse the database in Prisma Studio |

## Project structure

```text
src/app/[lang]/(site)    public pages: home, FAQ, privacy, eligibility, account, ...
src/app/[lang]/(auth)    login and register (no header or footer)
src/app/[lang]/(admin)   admin dashboard (own layout)
src/app/api              route handlers: auth, admin, chat, uploads
src/components           ui, layout, home sections, auth, admin
src/server               server-only code: database, auth, admin queries
src/lib                  code shared by server and browser: roles, permissions, schemas
src/i18n                 typed English and Dutch dictionaries
prisma                   schema, migrations, seed
public                   logo, favicons and images
```

Text lives in `src/i18n/dictionaries/`. English is the source of truth, so a missing Dutch key fails the
build.
