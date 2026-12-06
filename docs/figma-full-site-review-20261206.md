# Whole-site Figma follow-up — 6 December 2026

All work is uncommitted and undeployed in the existing Imadi checkout. The local preview uses the isolated SQLite review database. No production database, hosting, Git branch, commit, push or deployment was changed.

## Reference coverage

The current Design page contains six complete desktop references: Home `8019:126`, Service `8157:1455`, Projects `8168:1041`, Case Study `8213:852`, About `8222:2194`, and Contact `8377:568`. Components was also checked. Backup contains archived logo experiments, not more website pages. Services index, Products, Tijarat, HR Portal, Insights index/articles, privacy and 404 have no dedicated frames in that set; they use the same component and type system. No separate mobile frames were found. Mobile layouts are responsive adaptations.

The Figma connector denied file access. The signed-in browser editor supplied the six complete CSS exports and visible section/layer references. Later attempts to reopen the editor redirected to Recents. The existing local source exports were retained. No Figma layers were edited.

## Changes

- Home/About process: corrected 410 × 360 cards, 80px stagger, step typography, source background placement and single-line highlighted heading. Service process uses the separate centered, two-line heading composition.
- Product: removed extra logo/chip spacing from the floating composition; restored the 450px intro, 80px screen gap and 1600 × 889 screenshot composition. Genuine Tijarat captures remain linked at full size. Product details remain on their dedicated pages.
- About: restored its distinct 472/504/472/472px Card 3 variants, static primary icon tiles, 50px second-row gap and section height. It no longer inherits Home's shorter problem tiles.
- Service benefits: restored the two-column intro plus four numbered cards, 357px cards, 72px row gap, 80px ordinal, 48px title and compact factual summaries.
- Split features: restored 680/800px columns, 120px gap, Satoshi 72/88 headings and 800 × 600 screenshot stages. The two-row group matches the 1760px source composition.
- Project listing: restored 780 × 560 image stages, 48/64 Satoshi titles, dashed tags, 120px column gap, 80px row gap and 780 × 833 cards. All 12 projects remain; the extra row intentionally adds height compared with the ten-item sample.
- Case studies: replaced the narrow generic article with the source's editorial widths, large Satoshi headings, overview screenshot, offset challenge/solution panels, grouped real screenshot gallery, workflow cards and pastel outcome grid. Each project's actual narrative, available screens and outcomes determine its length. No sample Web3 palette, design deliverables, client quotes or performance percentages were invented.
- Article cards: restored 1600px section width, 506.67 × 600 cards, 304px image stages, 32/43 titles, 18/24 excerpts and 60px author marks. Condensed the excerpts while retaining article bodies.
- Testimonial slot: restored the 1231px horizontal-card composition. With no approved quotes published, it displays factual linked project stories using real app images. Approved testimonial records selected for a block take precedence. Editors can hide the whole block with its existing enabled control.
- FAQs: retained the full nine-answer CMS library and display six rows in the shared composition. Corrected inset strokes and the last row to produce the 620px list. Exclusive opening, keyboard focus and readable expanded answers remain.
- Contact: restored the 1360px sentence-case email heading, 202px rows, 48px link line height and 1920 × 980 photo. Email and phone use appropriate icons and verified destinations. The call timezone sits beside its label instead of adding a row.
- Footer: rebuilt the source's brand/sidebar divider, four directory columns, lower information row, inset rules, social controls and full-width wordmark. Unconfirmed sample opening hours are replaced with factual service/product links. Only existing privacy/contact/sitemap destinations are linked.
- 404: replaced the unsupported assertion that every missing page has moved with a direct page-not-found message and useful homepage direction.

## Measured desktop geometry

At 1920 CSS pixels, browser measurements agree with source section heights to within one CSS pixel for Home process (1507), Product (1819), project stories (1231), Insights (1338), shared Contact (1153), FAQ (1318), CTA (920), Footer (1219), About story (1644), service benefits (1106), service process (1614), and the two split rows together (1760). Final JSON records contain exact floating-point browser measurements.

Home retains the additional HR Portal promotion requested earlier. Project count, actual copy, screenshot proportions and case-study content intentionally differ from Figma's placeholder content. These facts prevent a claim that every whole-page raster is identical even where the shared layout measurements agree.

## Remaining visual limitation

The original footer raster named `12637455_5026570` is absent from the local exports and was not found on the mounted volume or in Downloads. Its glows are recreated in CSS. Replacing that recreation with the original file is still necessary for pixel-identical footer artwork. This is explicitly not presented as the recovered original asset.

## Verification

- All 30 public content routes checked in Chrome at 1512px desktop and 390px mobile: one H1, no document-width overflow, normal navigation starts at the top. The six reference templates also have 1920 × 1080 measurements.
- Mobile menu exposes Contact, closes after navigation and lands at scroll position zero from a scrolled case study.
- Mobile Apps filter returns Nutrilife; opening the case starts at the top. FAQ opening closes the previous answer. Loaded images were checked while reviewing rendered sections.
- Reviewed actual rendered process/product sections, About cards, service benefits, case overview/challenges, listing, form, email channels, FAQ and footer. See the linked image pack.
- `npm test`: 31 passed, 0 failed.
- `npm run typecheck`: passed.
- `npm run build`: passed with the dev server stopped and an inert local build-only PostgreSQL URL; no production database was contacted. The final isolated build was completed before restarting the preview.
- `npm run content:refresh`: final dry run had no pending collection/settings changes or skipped drafts.
- The 404 route renders the branded layout. No external form or email was submitted during this follow-up.

[Actual before/after images and route evidence](../output/website-review-complete-20261206/README.md)
