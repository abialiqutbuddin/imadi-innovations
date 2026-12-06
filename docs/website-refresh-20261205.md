# Website and company profile review - 5 December 2026

All changes are local, uncommitted and undeployed. The preview is at
http://localhost:3100. No production content or customer application data was changed.

## Messaging and products

- Homepage: **Custom software. Our own products.** The introduction explains custom
  web, mobile and desktop development alongside Tijarat and Tijarat HR Portal.
- Rewrote service, About, contact, process, FAQ and call-to-action copy around actual
  workflows, requirements, product demonstrations and agreed commercial scope.
- Added `/products` and `/hr-portal`; expanded the existing `/tijarat` page.
- Added the Tijarat HR Portal project, bringing the starter portfolio to 12 entries.
- Contact forms distinguish software services from product demo enquiries. Preferred
  call time is a request that the team confirms, rather than a live scheduling promise.
- Kept CMS editing authoritative. `website-refresh.ts` supplies reviewed editorial
  updates to the seed and explicit refresh command; it does not overwrite runtime CMS
  responses. Normal seed runs remain additive.

## External SSD and screenshots

`/Volumes/ExternalSSD` was mounted and inspected. Selected captures were visually
reviewed, optimized as WebP, and given captions, alt text and source credits.

| Area | New screenshots | Coverage |
| --- | ---: | --- |
| DockiShip | 7 | Inventory, orders, purchasing, transactions, marketplace invoices, mobile orders and stock verification |
| eClinicAssist | 5 | Directory, intake, credentialing enrollment, weekly scheduling and shift setup |
| PMO Karachi | 5 | Dashboard, events, tasks, mobile tasks and meeting notes |
| LyncHR | 3 | Dashboard, employee directory and attendance |
| Tijarat | 4 | Invoices, inventory, orders and purchases |
| Tijarat HR Portal | 5 | Dashboard, company setup, attendance, permissions and employee profile |

The 29 added files total approximately 2.45 MiB. Galleries retain the screenshot's
aspect ratio and link to its full image. Known older login/composite captures were
removed from the affected galleries; unrelated editor images are retained.

Sources:

- `/Volumes/ExternalSSD/Downloads/Backup/`: DockiShip, DockiShip mobile,
  eClinicAssist, PMO web/mobile, LyncHR and Tijarat portfolio archives.
- `/Volumes/ExternalSSD/OP/DockiShip/outputs/01a2076b-afb0-7bf2-9887-49a17d3c72dd/accounting-phase2-20261125/`:
  accounting review captures with demonstration company records.
- `/Volumes/ExternalSSD/OP/ECA/reports/schedule-preview/`: scheduling demonstrations.
- `/Users/abiali/Desktop/Projects/Tijarat HR Portal/outputs/hr-portal-sales-20261203/working/`:
  real frontend screens backed by fictional demo responses or a disconnected fixture,
  as documented in that folder's provenance file.

`src/content/portfolio-media.ts` records public captions and credits. The exact
source archive entries, dimensions and optimized sizes are retained locally in
`.work/portfolio-image-sources.json`.

No real customer financial reports, patient records or employee records were added.
Existing labelled placeholders remain for WhatsApp Worker, Codex Worker and Attendance
System; reviewed screenshots were not found for those backend-focused entries.

## Mobile Contact and page scrolling

- Contact is present inside the mobile navigation when the desktop button is hidden.
  The menu can scroll within a short viewport.
- New pathname navigation resets to the top independently of CSS smooth scrolling.
  Hash links are left to the router. History events are distinguished from new links
  so the reset does not replace the router's own history behavior.
- Verified a route change from 320 px down the Products page to About at `scrollY=0`,
  and navigation from the Process section to Projects at `scrollY=0`.
- Verified the cross-page Process anchor reaches its section.
- Verified mobile Contact navigation at a 375 CSS-pixel viewport, with no horizontal
  overflow. The product pages were also checked at mobile sizes.

## SEO and image delivery

- Shared metadata now supplies canonical URLs, descriptions, Open Graph and Twitter
  images, while preserving CMS overrides and no-index choices.
- Added Organization, WebSite and breadcrumb JSON-LD with safe serialization.
- Sitemap and robots share the configured canonical origin.
- Added a branded 1200 x 630 sharing image, SVG browser icon and Apple icon.
- Added a traditional multi-size `/favicon.ico` using the original Imadi M mark:
  16, 24, 32, 48, 64, 128 and 256 px. Verified its HTTP response and generated head links.
- Above-the-fold images load eagerly; galleries remain lazy loaded.
- Updated Next.js from 16.4.2 to the compatible 16.4.6 patch. This is not a claim that
  every transitive dependency advisory has been resolved.

## Company profile PDF

Final artifact: `output/pdf/Imadi Innovations - Company Profile.pdf`.

The 12-page A4 profile includes company positioning, five service areas, both owned
products, DockiShip, eClinicAssist, PMO Karachi, LyncHR, additional portfolio examples,
delivery process and public contact details. It uses the original Imadi logo and M
artwork, Space Grotesk and Satoshi fonts, and the white, purple and dark-ink palette
from the supplied Figma website reference:
https://www.figma.com/design/4YOqW3WUKIlEaocLabMIXP/Imadi-Innovations-Website?node-id=36-980

The connector did not have edit access to the Figma file. Its public browser canvas
and the existing repository exports were used as references; the Figma file was not
modified. No invented company statistics, client endorsements or measured business
outcomes were added. Application screenshots are labelled as demonstrations.

The PDF has embedded fonts, selectable text, bookmarks and clickable contact/project
links. Its HR demo link points to the existing Contact page so it does not depend on
publishing the new HR product page.

Build source: `scripts/build-company-profile.py`. It requires ReportLab, Pillow,
FontTools and Brotli in the Python environment and the repo's installed `sharp`
package. The script can also use dependencies installed under `.work/profile-python`.
It converts the repo's licensed WOFF2 fonts to local TTF intermediates and prepares
the original SVG logo automatically. It does not use cloud image generation.

```sh
python3 scripts/build-company-profile.py
mkdir -p tmp/pdfs/company-profile-20261205
pdftoppm -scale-to 1400 -png \
  'output/pdf/Imadi Innovations - Company Profile.pdf' \
  tmp/pdfs/company-profile-20261205/page
```

## Figma design follow-up

Actual app captures remain in use. The product spotlight now follows the layered
Figma composition, using four Tijarat screens rather than the sample CashPilot
artwork. Case studies use a pale hero, the source's title scale and a framed app
screen; galleries have soft panels and full-image links. The portfolio hero now
uses the current DockiShip inventory screen with a two-line heading. Capability
labels use a size suited to real words on desktop and mobile.

See [the dated Figma review](../DESIGN-GAPS.md) for the reference nodes and the
distinction between source layout and intentional content differences. No Figma
file edits or deployment were performed.

## Local content review commands

```sh
npm run content:refresh
npm run content:refresh -- --apply
```

The first command writes a before/after plan under `.work/`. The second applies it
to the local review CMS, checks record changes before updating, preserves drafts,
and uploads missing reviewed images. It refuses a database URL with a remote host.
It is not a deployment command. A later authorized production release must include
an explicit review of CMS content updates; deploying source alone does not transfer
the local SQLite database or publish this editorial content.

Current preview configuration uses `.work/website-review-20261205.db` and
`.work/website-review-media`, both ignored. A separate fresh database was seeded to
verify first-run content without changing this review database. No admin account
was seeded. Keep the existing private `.env` private.

## Verification

- `npm test`: 31 passing tests, including sharing metadata, editorial overrides,
  no-index behavior and JSON-LD serialization.
- `npm run typecheck`: passed.
- Production build with Next.js 16.4.6: passed. The build used a deliberately
  unreachable placeholder PostgreSQL URL; it did not read production content.
- Fresh isolated seed: 62 media records, 9 FAQs, 3 shared sections, 5 services,
  12 projects, 3 posts, 10 pages and site settings.
- HTTP checks: all 30 sitemap routes returned 200, had one H1, a title, description,
  canonical, social metadata and valid JSON-LD. All 61 referenced page images loaded.
  Full report: `.work/website-verification.json`.
- Browser contact test: a Tijarat HR Portal demo enquiry returned the configured
  success message and was verified in the isolated SQLite database. The record uses
  `website-review@example.test`; it is a local test, not a customer enquiry. Production
  email delivery was not exercised.
- PDF: every page rendered and visually inspected; text, links and bookmarks checked.

## Content still needing business input

Approved testimonials, real team biographies/photos and defensible numerical project
results remain editorial opportunities. Backend project screenshots can replace the
three labelled placeholders when suitable public demo captures are available.
Pricing, contractual support commitments and product licensing terms should come
from the actual offer rather than invented website copy.
