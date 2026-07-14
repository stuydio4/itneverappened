# לעולם לא קרה · NEVER HAPPENED

A one-page, zero-build site for a fictional boutique apartment-cleaning company in Gush Dan.
The whole page sits on one apartment photograph that **cleans itself as you scroll** — seven
stages crossfade from a post-party disaster to an immaculate, sunlit room. Hebrew is the
default language; English (LTR) is fully supported. Every call to action opens WhatsApp
directly — no forms, calculators, quotes, or booking flows.

## Run it

No build step, no dependencies. Either:

- Double-click `index.html`, **or**
- Serve the folder (recommended, so the `.webp` frames load cleanly):
  ```bash
  python3 -m http.server 8000    # then open http://localhost:8000
  ```

Deploy by uploading the whole folder to any static host (Netlify, Cloudflare Pages,
GitHub Pages, S3, or plain nginx/Apache).

## Files

- `index.html` — markup + inline SVG icons
- `styles.css` — all styling, the scroll/clean system, responsive + RTL/LTR
- `app.js` — language switching, the scroll-driven crossfade engine, reveals, interactions
- `assets/desktop/frame-01…07.webp` — landscape sequence (the TV story)
- `assets/mobile/frame-01…07.webp` — portrait sequence (the wall painting)

Only one orientation set is downloaded per device. The original PNG frames from the asset
pack are the source masters; these `.webp` files are optimized derivatives (same dimensions).

## Replace before going live

Everything demo-specific lives in **one place at the top of `app.js`**:

```js
const WHATSAPP_NUMBER = "972505550184";   // ← the real business number, digits only
```

Also replace, when you have real content:

- Phone number `050-555-0184` and Instagram `@lo.haya.cleaning` — in `index.html` footer
- Reviews, the "117 apartments" statistic and the "4.9/5 from 86 reviews" line — in `app.js`
  (`REVIEWS`, and the `proofStat` / `proofReviews` entries in the `T` object)
- Service hours — `hours` in the `T` object

The prefilled WhatsApp messages (HE + EN) are also in `app.js` (`WA_MSG`) if you want to tweak wording.

## Notes

- Fonts load Heebo from Google Fonts; if offline it falls back to Arial with stable metrics.
- Respects `prefers-reduced-motion` (frames switch discretely, no scrubbing/shine).
- Keyboard accessible: language switch, service rows, and every WhatsApp link.
