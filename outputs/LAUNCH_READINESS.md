# Aurivora Phase 3–4 Launch Readiness

## Implemented

- Kept the existing six-page site, brand palette and enquiry-led model.
- Added responsive full-bleed hero photography with readable text contrast; removed the separate hero image panel.
- Hid product and occasion cards that have no suitable mapped photo. There are no rendered “Photo being verified” cards or “Illustrative image” overlays.
- Added lazy loading for product, occasion and selection-basket image backgrounds; retained reduced-motion handling.
- Added unique route titles and descriptions, Open Graph/Twitter metadata, Organization JSON-LD, and a crawlable `robots.txt`.
- Added a policy information hub with eight sections explicitly marked as drafts pending confirmation and lawyer review; the hub is `noindex`.
- Improved required-field prompts, phone/email/date/quantity checks, catalogue request routing, mobile menu state, and a nine-step rental process using only supplied business terms.
- Replaced the ambiguous popup result with a visible WhatsApp draft link. The message clearly says it has not been sent; the customer must open WhatsApp and press Send.
- Added event hooks for CTA clicks, selection actions and enquiry-draft preparation without fake tracking IDs.

## Verification completed

- `node work\aurivora-route-check.cjs` — six page routes, unique titles, SEO/social metadata, palette, local asset paths, rewrites and hero background.
- `node work\aurivora-flow-check.cjs` — occasion/category filters, search, add/change/remove, basket persistence, form validation, catalogue and parent/institution WhatsApp drafts.
- `node work\audit-site-links.mjs` — 266 internal links and anchors, duplicate IDs and button actions across seven pages including the policy hub.
- Local HTTP preview returned `200` for `/`, all six site routes, `/policies/` and `/robots.txt`.

Desktop/tablet/mobile browser rendering and console/network inspection were not completed: the in-app browser refused the local preview connection even though local HTTP requests succeeded. The production host was not deployed or verified from this workspace.

## Remaining launch blockers

- **Enquiry capture:** the site has no backend or configured email service. WhatsApp drafts are not received until the customer sends them. Configure and test an actual email/backend endpoint before claiming reliable enquiry capture.
- **Production domain:** no canonical production origin was confirmed. Canonicals, absolute `sitemap.xml`, `og:url` and `og:image` are withheld until `AURIVORA_SITE_ORIGIN` is confirmed. Public search currently returns a jewellery studio for `www.aurivora.co.in`; verify that the intended host belongs to this business before using it.
- **Image completeness:** 15 of 58 product records and 4 of 37 occasion records are hidden because no suitable verified photograph is mapped. Public pages have no blank placeholders, but the full catalogue still needs approved imagery.
- **Legal and commercial review:** all eight policy sections are drafts only. Confirm the registered company name, CIN, GSTIN, registered office, grievance contact, exact advance-payment terms, cancellation/damage terms, city list and all final rental conditions; have counsel review the policies.
- **Analytics and verification:** provide GA4 and Meta Pixel IDs, Google Search Console verification, and analytics/privacy approval. The site currently emits only local event hooks; it sends no analytics events to those services.
- **Deployment:** confirm the hosting target and production release process, publish the site, then repeat browser and form delivery checks against production.

## Launch decision

**Not ready for launch.** The production origin, real enquiry delivery, final legal policies, complete approved imagery and production browser verification remain outstanding.
