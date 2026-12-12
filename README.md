# Dr Avinash Nalluri – ENT Website (Next.js + Tailwind)

Revamped website for https://dravinashent.com, built with the Lux Hospitals layout
(hero, promises, stats, treatment tiles, techniques, expert card, locations, steps,
testimonial marquee, FAQ, CTA) in the colours of the Dr Avinash logo
(teal · orange · magenta), with scroll-reveal, count-up, floating and marquee animations.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node 18.18 or newer.

## Pages

| URL | Content |
|---|---|
| `/` | Home |
| `/about-doctor` | About Doctor |
| `/our-services` | All services |
| `/services/[slug]` | 10 detail pages (sinus, tonsillitis, throat-problems, ear-pain-discharge, nasal-allergy, vertigo, snoring, deviated-nasal-septum, head-and-neck-surgery, rhinoplasty) |
| `/doctor-talks` | Videos |
| `/blog` | Articles |
| `/contact-us` | Contact + map |
| `/book-appointment` | Booking form (sends the request to WhatsApp) |

## Edit content

Almost everything is in **`src/data/site.ts`**: phone, addresses, services text,
testimonials, FAQs, promises, process steps.

- **Doctor photo:** put a file at `public/images/doctor.png` (portrait, ~800×1000). The
  home and About pages switch from the illustration to the photo automatically.
- **Doctor Talks:** add YouTube video IDs to `TALKS` in `site.ts`.
- **Blog:** add entries to `POSTS` in `site.ts`.
- **Colours:** `tailwind.config.ts` (`brand` = teal, `accent` = orange, `plum` = magenta).
- **Logo:** `public/logo.webp`. Favicon: `public/logo-icon.png`.

## Notes

- Page content was rewritten from the live site. Qualification details (MBBS/MS, memberships)
  were not on the old site, so none were added. Add them in `about-doctor/page.tsx` once confirmed.
- The service-page text is general patient information; please have Dr Avinash review it.
- The booking form opens WhatsApp with the details pre-filled (no backend needed).
- Deploy on Vercel / Netlify, or any Node host.
