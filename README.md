# Foodbyte Website

Website for [Foodbyte](https://foodbyte.ng), the on-demand delivery app for
Maiduguri, Nigeria: order from restaurants and grocery stores, or send a parcel, without
making the trip. Built with Next.js (App Router), TypeScript and Tailwind CSS.

The marketing pages are static. The pages that shared links open
(`/dish/{id}` and `/vendor/{id}`) are rendered on the server from the Foodbyte
API, and `/.well-known/` serves the files that let those links open the app.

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
- `public/app/` — the app screenshots shown in phone frames (captured from the
  Android app with a clean status bar, 600 px wide WebP).
- `app/layout.tsx` — SEO metadata (title, description, Open Graph, robots).
- `app/page.tsx` — section order + JSON-LD structured data
  (Organization, LocalBusiness, MobileApplication, FAQPage).
- `app/opengraph-image.tsx` — social share card, generated at build time.
- `app/sitemap.ts` / `app/robots.ts` — generate `/sitemap.xml` and `/robots.txt`.
- `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` — the round black
  Foodbyte logo, used as the favicon and home-screen icon.

## Links that open the app

- `app/dish/[dishId]` and `app/vendor/[vendorId]` — the page a shared link
  shows when the app isn't installed: the dish or restaurant, with App Store
  and Google Play buttons. A dish or vendor that's gone or hidden gets a
  "not available" page (HTTP 404). Data comes from `lib/api.ts` and refreshes
  every five minutes.
- Link previews: each dish and restaurant link gets its own preview card
  (photo, name, price or address, Foodbyte logo) for WhatsApp, X, Facebook and
  iMessage, from `opengraph-image.tsx` next to each page, drawn by `lib/og.tsx`
  with the fonts in `assets/fonts/`.
- `app/.well-known/assetlinks.json` (Android) and
  `app/.well-known/apple-app-site-association` (iOS) — built from
  `lib/app-links.ts`. They cover `/dish/*` and `/vendor/*` only.
- Both `foodbyte.ng` and `www.foodbyte.ng` must serve `/.well-known/*`
  themselves: **no redirect** from one host to the other on those paths, or
  the phone won't verify the link.

Environment variables (see `.env.example`):

| Name | Used for |
|---|---|
| `API_BASE_URL` | The Foodbyte API, ending in `/api`. Server only. |
| `ANDROID_SHA256_FINGERPRINTS` | The Android signing-key fingerprints for `assetlinks.json`, comma-separated. Read at build time. |

## Before launch — fill these in (`lib/site.ts`)

1. `socials` — Twitter/Instagram/Facebook URLs are `#` placeholders (hidden in
   the footer until set).
2. `API_BASE_URL` and `ANDROID_SHA256_FINGERPRINTS` in the host's settings.

## Deploy

Any Node host works; [Vercel](https://vercel.com) is the simplest: import the
repo, no config needed. Point the `foodbyte.ng` domain at the deployment, then
submit `https://foodbyte.ng/sitemap.xml` in
[Google Search Console](https://search.google.com/search-console) so Google
indexes the site quickly.
