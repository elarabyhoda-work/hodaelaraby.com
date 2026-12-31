# hodaelaraby.com — ŪSET website

Static site (HTML/CSS/JS, no build step) built from `website copy.docx`. Upload the folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Before launch — edit `assets/js/site.js` → `CONFIG`

| Setting | What it does |
|---|---|
| `whatsapp` | Digits only, e.g. `201001234567`. Turns on the WhatsApp button and links. |
| `formEndpoint` | The Web app URL of `tools/forms-to-gmail.gs`, a small Google Apps Script that emails every form, booking, receipt and order (with files) to your Gmail. Set-up steps are at the top of that file. **Without it, submissions are only saved in the visitor's browser.** |
| `email` | Shown in the footer when set. |
| `social` | Instagram, Facebook, TikTok and YouTube links, shown as icons in the footer and on Contact. |

Also in `site.js`:
- `OFFERINGS`: sessions, classes, gatherings and retreats with fees (`null` = to be confirmed) and dates.
- `FULL`: add an offering id to show its waitlist.
- `PRODUCTS`: ŪSET Essence blends (name, notes, size, price…).

## Placeholders

Anything still awaiting approved details (fees, venues, the Constitution text, itinerary, policies, blends) is hidden from visitors. In the HTML, search for `data-todo`: fill in the text, then delete the `data-todo` attribute to show it. In `site.js`, set the `null` fee, format or blend values, and `CONFIG.paymentDetails` for payment instructions.

When a policy is ready, also delete its “We’re finalising this section” line in `policies.html`.

## Events on the homepage

Add dated events to `EVENTS` in `site.js`. The homepage features the next one and lists the following three. Past events drop off by themselves.

## Hidden pages

Essence and Resources are kept but not linked. To bring one back, remove it from `HIDDEN_PAGES` in `site.js`, then delete `data-todo` from the Resources button in `index.html`, the Essence section in `story.html` and the Essence link in `account.js`.

## Limits of a static site

My Account, payment status and orders are stored in the visitor's browser. Confirming a booking or verifying a transfer happens on your side (from the `formEndpoint` inbox). A booking system with shared accounts would need a backend.

## After changing a style or script file

Every page links to `assets/css` and `assets/js` files with a version, such as `style.css?v=20261231w`. Change that version in all pages whenever one of these files changes, so returning visitors don’t see new pages with old styles.
