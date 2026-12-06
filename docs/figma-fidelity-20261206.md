# Figma fidelity review — 6 December 2026

All work is local, uncommitted and undeployed. The user requested closer fidelity
to the supplied design, while retaining the real application screenshots and
the company's software-services and owned-products positioning.

## Source

Figma file: [Imadi Innovations Website](https://www.figma.com/design/4YOqW3WUKIlEaocLabMIXP/Imadi-Innovations-Website?node-id=36-980).

The connector's `create_session` and `get_design_context` both reported missing
edit access. The signed-in Chrome editor exposed the Design properties and
**Copy/Paste as → Copy as code → CSS (all layers)**. Those visible exports were
used to replace the earlier visual estimates. No Figma layers were modified.
Dev Mode required an upgrade and was left unused.

The six source exports are in `.work/figma-fidelity-20261206/*-source.css`:

| Page | Figma frame |
| --- | --- |
| Home | `8019:126` (hero `8019:216`) |
| Services | `8157:1455` |
| Projects | `8168:1041` |
| Case study | `8213:852` (hero `8213:1479`) |
| About | `8222:2194` |
| Contact | `8377:568` |

## Corrections

Changes are in the existing style files rather than another overriding sheet.

- Restored the 120px desktop hero type, 96px section type, correct line heights
  and tracking, and cap-height text trimming. Figma's old `leading-trim` and
  `text-edge` names are expressed with the current `text-box-trim` and
  `text-box-edge` properties. Older browsers retain normal line boxes.
- Split designed heading lines into block spans so each retains its intended
  40px gap. The home heading follows the 132px baseline rhythm over three lines.
- Corrected header height, centered navigation, primary/dark button gradients,
  inner highlights, padding, icon sizing, radii and the thin header rule.
- Replaced invented radial hero backgrounds with the supplied gradient artwork
  at the exported rotation, size, opacity and blur.
- Restored the Projects 780px/200px/780px columns, Services 856px/160px/744px
  columns, and About 833px/400px/527px composition.
- Removed the invented perspective, dark screenshot borders and drop shadows
  from the Projects and case-study hero frames. Real app screenshots remain
  clickable, with `object-fit: contain` and their underlying files preserved.
- Restored the floating product screen positions and source dimensions while
  using actual Tijarat invoices, inventory, orders and purchases captures.
- Corrected Contact heading, columns, field gaps, 94px standard fields, 175px
  message field, callout art placement and consultation panel treatment.
- Corrected FAQ row treatment, arrow controls and spacing, removed the duplicate
  heading CTA, and grouped native details so opening one closes the other.
- Matched the editorial hero's dark action and the Problems section's dark
  action. Corrected featured-project typography, large capability labels and
  footer wordmark styling.
- Shortened display copy to fit the source text areas without reducing the
  intended typography. Detailed, specific descriptions remain further down the
  pages. Capability labels use factual offerings instead of unverified metrics.
- Kept the short problem-card copy within the source's 620 × 381px composition;
  restored the 1644px service text area and 206px rows, and the featured-project
  section's 160px outer spacing and 100px gap below its label.
- Extended the compact header menu through tablet widths to prevent collisions
  between the centered navigation and logo.

Text trimming reference: [MDN text-box-edge](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-box-edge).

## Measurements at 1920px

Browser values include fractional CSS-pixel rounding. Text content differs from
Figma; the table compares the corresponding component dimensions and styles.

| Element | Source | Previous preview | Corrected preview |
| --- | --- | --- | --- |
| Header height | 100px | 100.99px | 99.99px |
| Home hero heading | 120px / 132px, −4.8px tracking | 94px / 103.4px | 120px / 132px, −4.8px |
| Home heading width / height | 954 / 348px | 1003 / 207px | 954 / 348px |
| Home body line height | 32px | 36px | 32px |
| Home stats section height | 504px | generic layout | 503.98px |
| Home problem cards | 620 × 381px | expanded by long summaries | 620 × 381px |
| Home Problems section y / height | 1584 / 1420px | generic spacing | 1583.98 / 1420.37px |
| Home Services section y / height | 3004 / 2020px | generic spacing | 3004.34 / 2019.98px |
| Home service rows | 1760 × 206px | restricted text width | 1760 × 206px |
| Home Projects section y / height | 5024 / 2464px | generic spacing | 5024.32 / 2463.96px |
| Projects hero height | 733px | 980px | 733.70px |
| Projects image | 780 × 493px, radius 24px, x1060 | tilted 792 × 520px bounds | 780 × 493px, radius 24px, x1060 |
| Services hero height | 1000px | 1026px | 1000px |
| Services hero copy | 856 × 709px | 882px wide | 856 × 709.68px |
| Services image | 744 × 840px, x1096 / y180 | y194px | 744 × 840px, x1096 / y180 |
| About hero | 1252px high | 1238px high | 1251.98px high |
| About image | 1760 × 600px, y632, radius40 | y659, radius32 | 1760 × 600px, y632, radius40 |
| Contact heading | 80px / 88px, 144px high | 76px, 262px high | 80px / 88px, 144px high |
| Contact left column | 620 × 753px | longer untrimmed heading | 620 × 752.98px |
| Reusable Contact form | 780 × 753px | 780 × 930px | 780 × 752.94px |
| Product main screen | 1080 × 810px | estimated floating positions | 1080 × 810px |
| Product detail screens | 240 × 146, 400.8 × 248.25, 400 × 248px | estimated sizes | matching sizes within CSS rounding |
| Case-study cover | 1760 × 800px, radius24 | tilted black frame, radius32 stage | 1760 × 800px, radius24 |

## Intentional differences and limits

- The company's actual copy, real product captures, project counts and available
  case-study sections differ from the template content. Page lengths and some
  text wrapping therefore differ. This is not a claim of pixel identity for an
  entire page with different content.
- The dedicated Contact form retains its call-confirmation/time-zone helper.
  That adds about 58px to the static source form's height; no text is hidden to
  force the sample height. The reusable Contact form matches the source height.
- Additional real project galleries and the HR product remain. Unverified
  business-hours, testimonials or success statistics were not invented to fill
  the design's sample slots.
- The design supplies desktop references. The smaller layouts are responsive
  adaptations, checked at actual 1440px, 768px and 375px browser widths.

## Verification

- Existing automated suite: 31 passing tests.
- TypeScript check and production build passed with a deliberately unreachable
  build-only database URL, preventing production data access.
- Local CMS refresh was applied to the isolated SQLite preview. A subsequent
  dry run reported no pending uploads, document updates or settings changes.
- Nine desktop routes and eight routes at each of 1440px, 768px and 375px were
  checked. No horizontal document overflow or text outside the measured cards.
- Mobile Contact navigation and a route opened from a deeply scrolled FAQ both
  returned to page top. FAQ expansion was exercised in desktop and mobile.
- Before/after renders and JSON measurements are under
  `.work/figma-fidelity-20261206/`. A local content snapshot is
  `before-content.db` in the same directory.

The current local preview is [localhost:3100](http://localhost:3100/). The public
website has not received these changes. No commit, push, PR or deployment was
performed.
