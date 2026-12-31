# hodaelaraby.com — ŪSET website

Static site (HTML/CSS/JS, no build step) built from `website copy.docx`. Upload the folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Before launch — edit `assets/js/site.js` → `CONFIG`

| Setting | What it does |
|---|---|
| `whatsapp` | Digits only, e.g. `201001234567`. Turns on the WhatsApp button and links. |
| `formEndpoint` | A form service URL (Formspree, Basin, Getform…). Every form, booking request, receipt notice and order is POSTed here as JSON. **Without it, submissions are only saved in the visitor's browser.** |
| `email`, `instagram` | Shown in the footer when set. |

Also in `site.js`:
- `OFFERINGS`: sessions, classes, gatherings and retreats with fees (`null` = to be confirmed) and dates.
- `FULL`: add an offering id to show its waitlist.
- `PRODUCTS`: ŪSET Essence blends (name, notes, size, price…).

## Placeholders

Anything still awaiting approved details (fees, venues, the Constitution text, itinerary, policies, blends) has a striped highlight and `[brackets]` on the page. Search the HTML/JS for `tbc` to find them all.

## Limits of a static site

My Account, payment status and orders are stored in the visitor's browser. Confirming a booking or verifying a transfer happens on your side (from the `formEndpoint` inbox). A booking system with shared accounts would need a backend.
