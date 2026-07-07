# Apopka Air Duct Cleaning Pros

Rank-and-rent local lead-gen site. Next.js (App Router) + TypeScript + Tailwind, static-generated, Vercel-ready.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

## Architecture

Flat, crawlable, service + location silos.

```
/                         home (13 sections)
/services                 services overview
/services/[service]       8 service pages (SSG)
/locations                locations overview
/locations/[location]     6 location pages (SSG)
/about /contact /thank-you /privacy-policy /terms
/api/quote                lead handler
sitemap.xml  robots.txt
```

- 8 services: air-duct-cleaning, dryer-vent-cleaning, air-duct-sanitizing, air-duct-repair, commercial-air-duct-cleaning, emergency-air-duct-cleaning, same-day-air-duct-cleaning, air-duct-inspection
- 6 locations: apopka (primary), ocoee, winter-garden, altamonte-springs, maitland, mount-dora
- Schema: HVACBusiness, WebSite, Service, FAQPage, BreadcrumbList (no fake Review/AggregateRating)
- `trailingSlash: true`, hardcoded sitemap `LAST_MODIFIED`, sticky mobile call bar, tel: links, quote form on home/service/location/contact with server-side validation

## Content

All copy is data-driven and edited in two files:
- `src/data/services.ts`
- `src/data/locations.ts`

Every location page has unique local wording (real neighborhoods, landmarks, FL humidity/mold angle) to avoid thin/doorway pages.

## Pre-launch checklist (swap placeholders)

1. `src/config/site.ts` -> real tracking phone (`phone` + `phoneHref`), real `email`, real `url`. Optionally add a street address (only then is it emitted in schema).
2. `src/app/api/quote/route.ts` -> connect lead delivery (Zapier webhook / Resend email / CRM). Uncomment one block. If you call an external service, switch the route to `dynamic = "force-dynamic"`.
3. `src/components/Testimonials.tsx` -> replace clearly-marked sample testimonials with real, verifiable reviews before launch.
4. `src/app/privacy-policy/page.tsx` and `terms/page.tsx` -> have reviewed legal copy in place.
5. Add real photos to `/public` and reference with descriptive alt text (currently text-first, no stock filler).

## Deploy

Push to GitHub, import on Vercel. No env vars required until you wire lead delivery.
