# Aurivora

## Pages

- Home: `/`
- Occasions: `/occasions`
- Collections: `/collections`
- For Schools & Colleges: `/institutions`
- About Us: `/about`
- Contact Us: `/contact`

Each page has its own layout and URL. `_redirects` and `vercel.json` map clean routes to the page files. Static directory hosting also serves each route from its `index.html`.

## Preview

Open `index.html` directly for a local-file preview, or run the preview server from the workspace root:

```powershell
node .\work\preview-server.cjs
```

The preview server uses `http://127.0.0.1:4179/`. Keep the `assets` folder alongside the pages.

If that port is already in use, choose another one in PowerShell:

```powershell
$env:AURIVORA_PREVIEW_PORT = '4180'
node .\work\preview-server.cjs
```

## Browsing and enquiry flow

- The homepage links to occasion, category and age-group collection views.
- The Occasions page groups school, college, dance and special events with related collection and enquiry links.
- Collections can be searched and filtered by category and age group.
- The selection basket supports add, remove and quantity changes, persists across pages, and includes selected items in enquiry drafts.
- Institutional, parent or individual, and general forms validate required contact details and prepare WhatsApp drafts. Visitors review and send those drafts themselves. The static site does not store or deliver submissions.
- Basket selections and form submission do not confirm stock, price, booking or availability. Aurivora must confirm availability and logistics before preparing a quotation.

The approved contact details shown on the Contact page are phone/WhatsApp `8591744270`, `help@aurivora.co.in`, `hello@aurivora.co.in`, and the business location area Kopri, Thane West, Maharashtra. The location is not represented as a registered office.

## Images

Dedicated images in `assets` serve the hero, college feature, teen and college performers, regional Indian and Northeast Indian collections, international cultures, dance, jewellery, characters and creative themes. The hero uses the group photograph as a full-width background with contrast overlays and responsive text placement; the college feature uses a separate landscape image. Product imagery is cropped proportionally inside cards rather than stretched.

AI-generated images are illustrative and do not depict Aurivora customers or confirm rental inventory. Regional details should be reviewed with cultural advisors before images are presented as definitive references. Licensed photographs provide culturally specific Phulkari, Kashmiri pheran and Assamese Bihu references, plus a classical dance image. Credits and license links appear in every page footer. AI-generated images are labeled as illustrative and are not represented as verified inventory.

The explicit image assignments are in [`assets/aurivora-image-map.json`](assets/aurivora-image-map.json), with the full placement audit in [`IMAGE_AUDIT.md`](IMAGE_AUDIT.md). Each mapped product uses the same image and crop across collection cards, search results, previews and the basket. Product and occasion records without a suitable match remain in the audit but are hidden from public pages, so visitors see no blank image spaces. Currently 15 of 58 product entries and 4 of 37 occasion records are hidden pending suitable photographs. Product and occasion card backgrounds load lazily as they approach the viewport. Licensed photo credits and license links appear in the footer on every page.

No payment flow, booking confirmation, stock system, legal policy or final commercial terms are included.

## Phase 3 and 4 readiness

- The form buttons prepare an explicit WhatsApp draft link. The visitor still has to review and send it; this static website does not persist enquiries or send email. A real backend or configured mail service must be connected and tested before reliable capture can be claimed.
- The catalogue request CTA preselects a catalogue request in the relevant enquiry form. Institutional event fields become optional for that request.
- The policy information page is `policies/index.html`. It is marked `noindex` and clearly identifies all eight policy sections as pending business confirmation and lawyer review.
- `robots.txt` allows crawl access. Canonicals, absolute sitemap URLs and the social preview image are generated only after `AURIVORA_SITE_ORIGIN` is set to the confirmed production origin. Run `node work\generate-sitemap.mjs` after setting it.
- Analytics event hooks are present, but GA4, Search Console and Meta Pixel are not connected because no account IDs or verification files have been supplied.
- The supplied production domain is not confirmed. Public search currently associates `www.aurivora.co.in` with a jewellery studio; verify ownership and the intended host before adding canonical URLs or submitting a sitemap.
- Production deployment and delivery of a real enquiry have not been verified from this workspace.

See [`LAUNCH_READINESS.md`](LAUNCH_READINESS.md) for completed checks and outstanding blockers.

