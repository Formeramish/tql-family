# The TQL Family

Umbrella website for the **TQL Family of Companies** — a growing group of businesses built to help entrepreneurs lead, modernize, transition, and grow.

## TQL Companies

- [TQL Business Solutions](https://tqlbusiness.com) — Leadership & business coaching
- [TQL Software Solutions](https://tqlsoftware.com) — Websites, software & AI integration
- [TQL Acquisition Solutions](https://tqlacquisition.com) — Buy, sell & transition businesses
- TQL Equipment Sales — Coming soon (future planned company)

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Dark mode support

## Local Development

This site runs on port **3004** so all TQL family sites can be previewed simultaneously:

| Site | URL |
|------|-----|
| TQL Business Solutions | http://localhost:3000 |
| TQL Software Solutions | http://localhost:3001 |
| TQL Acquisition Solutions | http://localhost:3002 |
| Mahlon Ray Miller personal site | http://localhost:3003 |
| **TQL Family umbrella site** | **http://localhost:3004** |

```bash
npm install
npm run dev
```

Open [http://localhost:3004](http://localhost:3004)

## Environment Variables

Copy `.env.example` to `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://tqlfamily.com
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

## Pages

1. Home
2. About TQL
3. Our Companies
4. TQL Business Solutions
5. TQL Software Solutions
6. TQL Acquisition Solutions
7. TQL Equipment Sales (Coming Soon)
8. Vision & Values
9. Resources
10. Contact

## Before Public Launch

Review contact information in `data/contact.ts`, compliance language in `data/brand.ts`, and TQL Equipment Sales status in `data/companies.ts`.