<div align="center">

<img src="public/assets/images/logo.svg" alt="Huurbaken logo" width="88" />

# Huurbaken

**Sell your rented property directly — without the open market.**

A full-stack, bilingual (🇳🇱 Dutch / 🇬🇧 English) property-acquisition platform: a public website with an
eligibility check, a login-gated multi-step submission flow for property owners, and a role-based admin
area where staff review and manage every lead.

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-7-2d3748?logo=prisma)](https://www.prisma.io)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169e1?logo=postgresql&logoColor=white)](https://neon.tech)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

### [🌐 Live demo → huurbaken-real-estate-end-to-end.vercel.app](https://huurbaken-real-estate-end-to-end.vercel.app/)

[Demo accounts](#live-demo) · [Brand identity](#brand-identity) · [Screenshots](#screenshots) · [Workflows](#workflows) · [Architecture](#architecture) · [Getting started](#getting-started)

</div>

---

> **Huurbaken is a fictional German company** created for a full-stack challenge. It buys rented
> residential property directly from owners. The primary conversion is simple: **a signed-in owner
> submits a qualified property inquiry**, and staff can act on it immediately.

## Table of contents

1. [Highlights](#highlights)
2. [Live demo](#live-demo)
3. [Brand identity](#brand-identity)
   - [Logo files (SVG + favicon)](#logo-files-svg--favicon)
   - [Colors](#colors)
   - [Typography](#typography)
4. [Screenshots](#screenshots)
   - [Staff view: role-based access](#staff-view-role-based-access-in-action)
5. [Features](#features)
6. [Workflows](#workflows)
   - [Property owner journey](#1-property-owner-journey)
   - [Staff & admin workflow](#2-staff--admin-workflow)
   - [End-to-end: from submission to decision](#3-end-to-end-from-submission-to-decision)
7. [Architecture](#architecture)
8. [Roles & permissions](#roles--permissions)
9. [Data model](#data-model)
10. [Tech stack](#tech-stack)
11. [Getting started](#getting-started)
12. [API overview](#api-overview)

## Highlights

- 🌍 **Fully bilingual (NL / EN):** localized routes (`/nl/…`, `/en/…`), type-checked translations (TypeScript guarantees every English text has a Dutch version, so a half-translated page can never ship), and a language switcher that keeps you on the same page.
- ✅ **Public eligibility check:** anonymous, stores nothing, and its answers **prefill the submission form** after login.
- 🔐 **Login gate at the right moment:** browsing and the eligibility check are open; login is enforced only when an owner starts submitting, and they return to exactly where they were.
- 🧾 **Six-step submission wizard:** per-step Zod validation, a progress bar, back/next navigation, a review step, and a **local draft** so an expired session never loses work.
- 📎 **Direct-to-storage file uploads:** photos, PDFs and other files go straight to a **private S3-compatible bucket** through presigned URLs; the server then re-checks size, type and the file's **magic bytes**.
- 🏠 **"My properties":** owners track every submission and its status, read-only, with secure file downloads.
- 🛠️ **Admin area with permission-based RBAC:** dashboard, filterable and searchable lead pipeline, lead detail with status changes, staff assignment, internal notes, a status audit trail, and user and role management.
- 🛡️ **Security as a feature:** Argon2id hashing, short-lived access tokens with refresh, server-side permission checks on every request, IDOR-safe owner queries, and open-redirect protection.

## Live demo

| | |
|---|---|
| 🌐 Website | **https://huurbaken-real-estate-end-to-end.vercel.app** ([English](https://huurbaken-real-estate-end-to-end.vercel.app/en) · [Nederlands](https://huurbaken-real-estate-end-to-end.vercel.app/nl)) |
| 👤 Owner demo account | `samisiam851@gmail.com` / `test_pass` |
| 🧑‍💼 Staff demo account | `samisiam852@gmail.com` / `test_pass` |
| 🔑 Admin demo account | `admin@gmail.com` / `set it while seeding` |

## Brand identity

Huurbaken buys rented homes from their owners, so the brand has to feel **trustworthy, calm and
professional** — closer to a bank or notary than to a flashy property portal. Deep blues carry that
trust; a single bright blue keeps calls to action friendly and easy to find.

### Logo files (SVG + favicon)

<table>
  <tr>
    <td align="center"><img src="public/assets/images/logo.svg" width="72" alt="Huurbaken logo, blue" /></td>
    <td align="center"><img src="public/favicon.svg" width="72" alt="Huurbaken favicon" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Logo mark</sub></td>
    <td align="center"><sub>Favicon / app icon</sub></td>
  </tr>
</table>

The mark is four rounded tiles — two circles and two soft blocks — set in a 2×2 grid, like the windows
or units of a rented building. It works at 16 px and next to the **HUURBAKEN** wordmark set in the brand typeface.

| File | Format | Use |
|---|---|---|
| [`public/assets/images/logo.svg`](public/assets/images/logo.svg) | SVG | Primary logo mark (blue), on light backgrounds |
| [`public/assets/images/logo-white.svg`](public/assets/images/logo-white.svg) | SVG | White logo mark, on dark backgrounds (footer, admin sidebar) |
| [`public/favicon.svg`](public/favicon.svg) | SVG | Favicon for modern browsers (white mark on a blue rounded square) |
| [`public/favicon.ico`](public/favicon.ico) | ICO | Favicon fallback for older browsers |
| [`public/favicon-32x32.png`](public/favicon-32x32.png) | PNG 32×32 | Favicon PNG |
| [`public/apple-touch-icon.png`](public/apple-touch-icon.png) | PNG | Home-screen icon on iOS |

### Colors

| Swatch | Name | Hex | Use |
|---|---|---|---|
| ![#2355A0](https://img.shields.io/badge/%20-%20-2355A0?style=flat-square) | Huurbaken Blue (`brand`) | `#2355A0` | Logo, headings, links, accents |
| ![#102C57](https://img.shields.io/badge/%20-%20-102C57?style=flat-square) | Deep Navy (`brandDark`) | `#102C57` | Page headers, footer, admin sidebar, primary buttons |
| ![#4EADF2](https://img.shields.io/badge/%20-%20-4EADF2?style=flat-square) | Sky Blue (`brandLight`) | `#4EADF2` | Highlight buttons, icons on dark backgrounds |
| ![#EEF4FB](https://img.shields.io/badge/%20-%20-EEF4FB?style=flat-square) | Pale Blue (`brandPale`) | `#EEF4FB` | Light section backgrounds, cards |
| ![#FFFFFF](https://img.shields.io/badge/%20-%20-FFFFFF?style=flat-square) | White | `#FFFFFF` | Page background, text on dark |

The colors are defined once as Tailwind tokens in [`tailwind.config.mjs`](tailwind.config.mjs).

### Typography

| Font | Source | Weights | Use |
|---|---|---|---|
| **Saira Semi Condensed** | [Google Fonts](https://fonts.google.com/specimen/Saira+Semi+Condensed) via `next/font` | 100–900 | Everything: wordmark, headings, body text and UI |

A semi-condensed sans-serif keeps headings strong and compact, and stays readable in dense admin tables.
It is self-hosted by `next/font` (no request to Google at runtime) and loaded in
[`src/app/[lang]/layout.tsx`](src/app/%5Blang%5D/layout.tsx).

## Screenshots

### Property owner

| Submission wizard: photos and files | My properties |
|---|---|
| ![Six-step submission form, step 4: photos and files](docs/screenshots/sell-form-files.png) | ![Owner's list of submitted properties with status](docs/screenshots/my-properties.png) |

<!--
  More screenshots to add (save them in docs/screenshots/ with these names):
  | ![Homepage hero](docs/screenshots/home-hero.png) | ![Eligibility result](docs/screenshots/eligibility-result.png) |
  | ![Login gate](docs/screenshots/login-gate.png)   | ![Dutch version](docs/screenshots/home-nl.png)                 |
  | ![Mobile views](docs/screenshots/mobile.png)     | ![Submission success](docs/screenshots/submit-success.png)     |
-->

### Admin area

| Overview dashboard | Lead pipeline |
|---|---|
| ![Admin overview with KPIs, pipeline and latest submissions](docs/screenshots/admin-overview.png) | ![Lead list with status filters, counts and search](docs/screenshots/admin-leads.png) |

| Lead detail: manage, assign, files | Users & roles |
|---|---|
| ![Lead detail with status, assignee, owner, files and notes](docs/screenshots/admin-lead-detail.png) | ![User management and role/permission matrix](docs/screenshots/admin-users-roles.png) |

### Staff view: role-based access in action

![Staff member's lead list showing only the lead assigned to them](docs/screenshots/staff-assigned-leads.png)

The same admin area, signed in as **Staff**. Two things change automatically, based on permissions:

- **Only assigned leads are visible.** Staff have `lead.read.assigned` instead of `lead.read.all`, so every list, count, search and detail page is filtered to the leads assigned to them. This filter runs on the server, not in the UI.
- **No *Users & roles* menu.** Managing accounts needs `user.manage`, which only administrators have. Opening `/admin/users` directly is blocked too.

## Features

### 🌐 Public website
- Homepage, FAQ and privacy pages in Dutch and English, with full SEO (metadata, `hreflang`, sitemap, structured data).
- **Eligibility check:** four quick questions give an instant result, with no account needed and nothing stored.

### 👤 Property owners
- Quick registration, then a **six-step submission form** prefilled with the eligibility answers.
- Photo and document uploads, a draft saved in the browser, and a reference number like `HB-2026-00002`.
- **My properties:** track each submission's status, history and files.

### 🧑‍💼 Staff & administrators
- **Dashboard** with key numbers, the lead pipeline and the latest submissions.
- **Leads:** filter by status, search, open a lead, change its status, assign it and add internal notes.
- **Users & roles:** add staff, change roles, block accounts and see what each role may do.
- Staff only see the leads assigned to them; admins see everything.

## Workflows

### 1. Property owner journey

```mermaid
flowchart TD
    A([Visitor lands on Huurbaken]) --> B[Homepage · NL / EN]
    B --> C{What next?}
    C -->|Check suitability| D[Eligibility check<br/>public · nothing stored]
    C -->|Sell now| G
    D --> E{Result}
    E -->|Potentially suitable| G[Start submission<br/>/sell-your-property]
    E -->|Not sure / unlikely| F[Contact Huurbaken]
    D -. answers kept in sessionStorage .-> W

    G --> H{Signed in?}
    H -->|No| I[Login or register<br/>callbackUrl kept]
    I --> W
    H -->|Yes| W[Submission wizard<br/>prefilled from eligibility + account]

    W --> S1[1 · Property] --> S2[2 · Rental situation] --> S3[3 · Property details]
    S3 --> S4[4 · Photos & files<br/>direct upload to private storage] --> S5[5 · Contact details + privacy consent] --> S6[6 · Review]
    S6 --> P[POST /api/leads]
    P --> V{Session, permission,<br/>Zod and file checks}
    V -->|Fail| X[Clear error · draft kept]
    X --> S6
    V -->|Pass| OK[✅ Saved · reference HB-2026-xxxxx]
    OK --> MP[My properties<br/>status + history + files]
```

### 2. Staff & admin workflow

```mermaid
flowchart TD
    L([Staff opens /login]) --> A[Email + password]
    A --> B{Valid and active?}
    B -->|No| E[Generic error]
    B -->|Yes| R{Permissions}
    R -->|lead.read.* / user.manage| ADM[Admin area]
    R -->|owner only| ACC[My account]

    ADM --> OV[Overview<br/>KPIs · pipeline · latest]
    ADM --> LL[Leads<br/>filter · search · paginate]
    ADM --> UR[Users & roles<br/>needs user.manage]

    LL --> LD[Lead detail]
    LD --> ST[Change status<br/>lead.update.all / .assigned]
    LD --> AS[Assign to staff<br/>lead.assign]
    LD --> NT[Internal note<br/>lead.note.create]
    LD --> DL[Download file<br/>60-second signed link]
    ST --> AU[(Status history row<br/>same transaction)]

    UR --> CU[Create staff account]
    UR --> CR[Change role]
    UR --> BL[Block / unblock]
```

### 3. End-to-end: from submission to decision

```mermaid
sequenceDiagram
    autonumber
    actor O as Owner
    participant B as Browser
    participant API as Next.js API
    participant S3 as Private object storage
    participant DB as PostgreSQL
    actor St as Staff / Admin

    O->>B: Fills the 6-step form
    B->>API: POST /api/uploads (category, type, size)
    API-->>B: Presigned PUT URL (5 min) + random key
    B->>S3: Upload file directly (progress bar)
    O->>B: Review & submit
    B->>API: POST /api/leads (Bearer access token)
    API->>API: Verify token · re-read user · check lead.create.own
    API->>S3: HEAD + first bytes of each file (owner's own keys only)
    API->>DB: Transaction: user details → property (upsert) → lead + consent + status row + files
    API-->>B: 201 { reference: HB-2026-00002 }
    B-->>O: Success → "My properties"

    St->>API: GET admin lead list (scoped by permission)
    API->>DB: Query through scope()
    St->>API: PATCH status / assignee · POST note
    API->>DB: Update lead + LeadStatusChange in one transaction
    O->>API: GET /api/me/leads (filtered by session owner)
    API-->>O: Updated status and history
```

## Architecture

```mermaid
flowchart LR
    subgraph Client["Browser"]
        UI[React 19 UI<br/>Tailwind · daisyUI]
    end

    subgraph Next["Next.js 16 · App Router (single deployable app)"]
        PX[proxy.ts<br/>locale redirect + fast route guard]
        PG["Pages /[lang]/…<br/>(site) · (auth) · (admin)"]
        API["Route handlers /api/*"]
        AUTH[Auth<br/>NextAuth + JWT access/refresh]
        RBAC[Permissions<br/>re-read from the database]
        ZOD[Zod schemas<br/>shared client ⇄ server]
        SRV["src/server/*<br/>server-only services"]
    end

    DB[(PostgreSQL · Neon<br/>via Prisma 7)]
    OBJ[(Neon Object Storage<br/>private S3 buckets · eu-central-1)]

    UI --> PX --> PG
    UI --> API
    API --> AUTH --> RBAC
    API --> ZOD
    PG --> SRV
    API --> SRV
    SRV --> DB
    SRV --> OBJ
    UI -. presigned PUT/GET .-> OBJ
```

**Design principles**

- **The proxy is a fast first check, not the security boundary.** Every page and API route re-verifies the user against the database (active account, current permissions).
- **Permissions, not role names.** Code checks keys like `lead.read.assigned`; roles are rows in the database, so they can change without a deploy.
- **Server-only code lives in `src/server/`** (marked `server-only`); code shared with the browser lives in `src/lib/`. Next.js blocks any attempt to import server code into the browser, so database access and secrets can't leak to the client.
- **Owners are never chosen by the browser.** The owner always comes from the verified session, and every owner query filters by `property.ownerId = session user`.

## Roles & permissions

| Permission | Owner | Staff | Admin |
|---|:---:|:---:|:---:|
| `lead.create.own` — submit own properties | ✅ | | |
| `lead.read.own` — view own submissions | ✅ | | |
| `lead.read.assigned` — view assigned leads | | ✅ | |
| `lead.read.all` — view all leads | | | ✅ |
| `lead.update.assigned` — update assigned leads | | ✅ | |
| `lead.update.all` — update any lead | | | ✅ |
| `lead.assign` — assign leads to staff | | | ✅ |
| `lead.note.create` — add internal notes | | ✅ | ✅ |
| `profile.update.own` — update own profile | ✅ | ✅ | ✅ |
| `user.manage` — create, block and change accounts | | | ✅ |
| `role.manage` — manage roles | | | ✅ |

New registrations always receive `OWNER`. Staff accounts are created by an administrator.

## Data model

```mermaid
erDiagram
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : "granted by"
    ROLE ||--o{ USER : "assigned to"
    USER ||--o{ PROPERTY : owns
    PROPERTY ||--o{ LEAD : "submitted as"
    USER |o--o{ LEAD : "assigned (staff)"
    LEAD ||--o{ CONSENT : "recorded with"
    LEAD ||--o{ LEAD_NOTE : has
    LEAD ||--o{ LEAD_STATUS_CHANGE : "history of"
    LEAD ||--o{ LEAD_FILE : has
    LEAD ||--o{ NOTIFICATION : triggers
```

The schema is normalised (3NF): a property's address is stored once and reused across submissions;
consent is its own record with a policy version; status changes form an audit trail. Money uses
`Decimal(14,2)`. The full schema is in [`prisma/schema.prisma`](prisma/schema.prisma).



## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, route handlers, `proxy.ts`), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3, daisyUI, Lenis smooth scrolling |
| Auth | NextAuth (credentials) + `jose` JWT access and refresh tokens |
| Database | PostgreSQL (Neon) with Prisma 7 and the `pg` driver adapter |
| Storage | Neon Object Storage (S3-compatible), AWS SDK v3 presigned URLs |
| Validation | Zod 4 |
| Hosting | Vercel |


## Getting started

### Prerequisites

- Node.js 20+ and Yarn 1 (`corepack enable`)
- A PostgreSQL database (a free [Neon](https://neon.tech) project works well)
- Neon Object Storage (or any S3-compatible service) with two **private** buckets, for file uploads

### Setup

```bash
# 1. Install dependencies (this also generates the Prisma client)
yarn install

# 2. Configure the environment
cp .env.example .env.local
# fill in the values (see the table below)

# 3. Create the tables, roles and permissions
yarn db:deploy

# 4. Create the first administrator from SEED_ADMIN_* in .env.local
yarn db:seed

# 5. Start the dev server
yarn dev
```

Open http://localhost:3000. You are redirected to `/nl` or `/en` based on your browser language.

### Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Pooled PostgreSQL connection (app) |
| `DIRECT_URL` | Direct connection (migrations and seed) |
| `NEXTAUTH_SECRET`, `NEXTAUTH_URL` | NextAuth cookie encryption and the site URL |
| `AUTH_ACCESS_TOKEN_SECRET`, `AUTH_REFRESH_TOKEN_SECRET` | Two separate secrets for the access and refresh JWTs |
| `AUTH_ACCESS_TOKEN_TTL` | Optional access-token lifetime in seconds (default 900) |
| `APP_URL` | Absolute URL for canonical links and the sitemap |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_ADMIN_NAME` | First admin account (development) |
| `AWS_ENDPOINT_URL_S3`, `AWS_REGION` | Object storage endpoint and region (`eu-central-1`) |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Storage credential |
| `AWS_S3_BUCKET_IMAGES`, `AWS_S3_BUCKET_DOCUMENTS` | Private buckets for photos and for documents and other files |

Generate secrets with `openssl rand -base64 48`. Never commit `.env.local`.

### Scripts

| Command | What it does |
|---|---|
| `yarn dev` | Start the development server |
| `yarn build` | Generate the Prisma client and build for production |
| `yarn start` | Run the production build |
| `yarn lint` | Run ESLint |
| `yarn db:migrate` | Create and apply a new migration (development) |
| `yarn db:deploy` | Apply migrations (production / CI) |
| `yarn db:seed` | Create or reset the admin account |
| `yarn db:studio` | Open Prisma Studio |

### Deploying to Vercel

1. Import the repository in Vercel. The build command `yarn build` already runs `prisma generate`.
2. Add every environment variable above (set `NEXTAUTH_URL` and `APP_URL` to the production URL).
3. Run `yarn db:deploy` against the production database, then `yarn db:seed` once.
4. Smoke-test: public pages in both languages → register → submit a property → see it in the admin area.

## API overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create an owner account |
| `*` | `/api/auth/[...nextauth]` | Public | Sign in, session, sign out |
| `GET` | `/api/auth/me` | Signed in | Current user, role and permissions |
| `POST` | `/api/uploads` | `lead.create.own` | Presigned upload URL for one file |
| `POST` | `/api/leads` | `lead.create.own` | Submit a property |
| `GET` | `/api/me/leads` | `lead.read.own` | Owner's own submissions |
| `GET` | `/api/me/leads/:id` | `lead.read.own` | One own submission (others → 404) |
| `GET` | `/api/me/leads/:id/files/:fileId` | `lead.read.own` | 60-second download link |
| `PATCH` | `/api/admin/leads/:id` | `lead.update.*` / `lead.assign` | Change status or assignee |
| `POST` | `/api/admin/leads/:id/notes` | `lead.note.create` | Add an internal note |
| `GET` | `/api/admin/leads/:id/files/:fileId` | `lead.read.*` | 60-second download link |
| `POST` | `/api/admin/users` | `user.manage` | Create a staff account |
| `PATCH` | `/api/admin/users/:id` | `user.manage` | Change role, block or unblock |

Admin and owner pages read their data in server components through the same scoped functions
(`src/server/admin/leads.ts`, `src/server/leads.ts`), so lists and details need no extra GET endpoints.


---

<div align="center">
<sub>Built by <b>Samiul Islam</b> as a full-stack challenge · Huurbaken is a fictional company.</sub>
</div>
