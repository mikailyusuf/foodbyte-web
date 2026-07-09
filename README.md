# Foodbyte Website

Marketing website for [Foodbyte](https://foodbyte.ng) — food delivery, package
dispatch and last-mile logistics in Maiduguri, Nigeria. Built with Next.js
(App Router), TypeScript and Tailwind CSS. Fully static — no backend.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things live

- `lib/site.ts` — **all site content constants**: store links, email, address,
  WhatsApp number, social URLs, FAQ copy. Edit here first.
- `components/` — one file per page section (Header, Hero, Services, …).
- `app/layout.tsx` — SEO metadata (title, description, Open Graph, robots).
- `app/page.tsx` — section order + JSON-LD structured data
  (Organization, LocalBusiness, MobileApplication, FAQPage).
- `app/opengraph-image.tsx` — social share card, generated at build time.
- `app/sitemap.ts` / `app/robots.ts` — generate `/sitemap.xml` and `/robots.txt`.

## Before launch — fill these in (`lib/site.ts`)

1. `whatsappNumber` — currently a placeholder (`2340000000000`). Use the real
   WhatsApp business number in international format without `+`.
2. `socials` — Twitter/Instagram/Facebook URLs are `#` placeholders.

## Deploy

Any Node host works; [Vercel](https://vercel.com) is the simplest: import the
repo, no config needed. Point the `foodbyte.ng` domain at the deployment, then
submit `https://foodbyte.ng/sitemap.xml` in
[Google Search Console](https://search.google.com/search-console) so Google
indexes the site quickly.
