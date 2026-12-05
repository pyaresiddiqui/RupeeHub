# PayConnect — Fintech Website

A premium, production-ready marketing website for **PayConnect**, a financial
technology-focused business based in India.

> **Powering Payments. Connecting Businesses.**

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion,
React Hook Form and Zod.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment config and fill in values
cp .env.example .env.local

# 3. Run the dev server
npm run dev
# → http://localhost:3000
```

### Other scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the development server              |
| `npm run build`     | Create an optimised production build      |
| `npm run start`     | Serve the production build                |
| `npm run lint`      | Run ESLint                                |
| `npm run typecheck` | Type-check with the TypeScript compiler   |

---

## Project structure

```
src/
├── app/                    # Routes (App Router)
│   ├── layout.tsx          # Root layout: fonts, navbar, footer, metadata
│   ├── page.tsx            # Homepage
│   ├── about/              # About Us
│   ├── solutions/          # Solutions index + [slug] detail pages
│   ├── industries/         # Industries index + [slug] detail pages
│   ├── partners/           # Partner With Us (enquiry form)
│   ├── contact/            # Contact (form + map)
│   ├── privacy-policy/ …   # Legal pages
│   ├── api/                # Form backends (contact, partner)
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # robots.txt
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── ui/                 # Reusable primitives (Button, Section, Card…)
│   ├── home/               # Homepage sections
│   ├── forms/              # Contact & Partner forms + fields
│   └── seo/                # JSON-LD structured data
└── lib/
    ├── site.ts             # ★ Company info & navigation (single source of truth)
    ├── solutions.ts        # ★ Solution catalogue (edit / activate services here)
    ├── industries.ts       # ★ Industry catalogue
    ├── faq.ts              # FAQ content
    ├── validation.ts       # Zod form schemas
    └── submissions.ts      # Server-side form delivery
```

`★` = the files the business owner is most likely to edit.

---

## Editing content

- **Company details** (phone, email, address, GSTIN, tagline, nav): `src/lib/site.ts`
- **Solutions**: `src/lib/solutions.ts`
  - Each solution has an `available` flag. It is `false` by default.
  - **Set `available: true` only for services PayConnect actually offers and is
    permitted to offer.** The flag lets you filter so that only verified
    offerings are published, without deleting the content.
  - `hasPage: true` gives a solution its own detail route under `/solutions/<slug>`.
- **Industries**: `src/lib/industries.ts` (same `hasPage` pattern).
- **FAQ**: `src/lib/faq.ts`
- **Legal pages**: `src/app/privacy-policy`, `terms-and-conditions`,
  `disclaimer`, `grievance-redressal`. These are **editable templates** and
  should be reviewed by a qualified legal professional before publication.

---

## Forms & backend

The Contact and Partner forms submit to real API routes
(`/api/contact`, `/api/partner`) with **server-side Zod validation**. Delivery:

1. **If `RESEND_API_KEY` is set** → a notification email is sent via
   [Resend](https://resend.com) to `CONTACT_INBOX`.
2. **Otherwise** → submissions are appended to `data/submissions.json` so
   nothing is lost during local development.

A success response is only returned after a submission is actually handled —
there is **no fake success**.

To enable email, set in `.env.local`:

```
RESEND_API_KEY=your_resend_api_key
CONTACT_INBOX=payconnect48@gmail.com
CONTACT_FROM="PayConnect Website <noreply@yourdomain.com>"
```

(`CONTACT_FROM` must be a verified sender/domain in your Resend account.)

---

## Brand & design system

- **Colours** and **typography** are defined in `tailwind.config.ts` and
  `src/app/globals.css`.
- **Fonts**: Manrope (display/headings) + Inter (body), via `next/font`.
- **Logo assets**: `public/brand/` — the official PayConnect lockup and symbol.
- Animations use Framer Motion and **respect `prefers-reduced-motion`**.

The visual language is editorial but layered: hairline borders, generous
whitespace, and cobalt used as a focused accent — combined with **alternating
section backgrounds** so the page never reads as one flat white wall.

- **Hero** — a rich indigo → cobalt → violet gradient (`.hero-aurora`), restricted
  to the hero, behind a transparent white navbar. The phone mockup
  (`src/components/home/PhoneShowcase.tsx`) is a **design mockup only** — every
  figure is placeholder data, labelled "Illustrative product UI".
- **Section tones** (`Section` `tone` prop): `paper` (white), `ice` (soft blue),
  `lavender`, `mist` (blue-grey), and `dark` (`.section-navy` — a premium midnight
  navy with subtle indigo/cobalt light leaks). The homepage alternates
  white → ice → navy → white → lavender → navy → white → mist → white → lavender,
  then the navy footer.
- **Photography** lives in `public/images/` (Unsplash — free for commercial use,
  no attribution required). Industry cards, the About, Solutions, Partnership and
  Global-payments sections use real, relevant photography. The
  "Connecting businesses to a world of digital payments" section is an
  **illustrative technology concept** and makes no coverage claims.

### Palette

| Token    | Hex       | Use                          |
| -------- | --------- | ---------------------------- |
| Canvas   | `#FAFAF7` | Warm off-white page bg       |
| Paper    | `#FFFFFF` | Cards / raised surfaces      |
| Ink      | `#0B1120` | Midnight navy — headings     |
| Ice      | `#EAF2FC` | Soft ice-blue section tint   |
| Lavender | `#F1EEFB` | Light lavender section tint  |
| Mist     | `#EDEFF5` | Light blue-grey section tint |
| Slate    | `#454E5E` | Body text                    |
| Cobalt   | `#1E3ED9` | Accent (links, highlights)   |
| Steel    | `#5E7595` | Secondary accent             |
| Line     | `#E8E7E0` | Hairline borders             |
| Midnight | `#0B1120` | Dark contrast sections       |

---

## SEO

- Per-page titles, descriptions, canonical URLs and Open Graph metadata.
- `Organization`, `ProfessionalService` (LocalBusiness), `BreadcrumbList` and
  `FAQPage` JSON-LD — built **only from verified company information**.
- `sitemap.xml` and `robots.txt` generated automatically.
- Set `NEXT_PUBLIC_SITE_URL` to your production domain so canonical URLs,
  the sitemap and Open Graph tags resolve correctly.

---

## Built for growth

The architecture is structured so future modules (merchant dashboard, customer
login, developer portal, blog, admin, etc.) can be added as new route groups
and components without reworking the foundation. No placeholder/fake dashboard
functionality is included today.

---

## Responsible content note

This website deliberately avoids inventing registrations, RBI/banking
partnerships, certifications, awards, customer counts, transaction volumes or
performance guarantees. Any dashboard figures shown are clearly labelled
**illustrative / demo data**. Publish only verified offerings and claims.
