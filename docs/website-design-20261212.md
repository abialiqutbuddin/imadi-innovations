# Imadi and Tijarat design update

The December 12 preview combines public frontend changes with two scoped CMS updates. The local SQLite preview already has both. Its pre-change backup is in `.work/design-review-1212/before.db`. Keep the database and the private refresh plans out of source control.

## Content ownership

- Edit the homepage hero, selected projects, service order, product summaries, process steps and insights in Pages. The homepage finds a published project with the hero image in its gallery, then uses that project's first portrait screenshot as the companion device. The current pairing is PMO Karachi.
- The shared contact and FAQ sections still use the existing records. The design pass preserves the published form identifiers, custom fields, choices and submission settings. Disabled sections remain in the editor.
- Tijarat uses `/tijarat` for English and `/ur/tijarat` for Urdu. Choose the matching path for each campaign. The language switch preserves UTM parameters and fbclid. Enquiries keep their source path. No third-party ad tracking is installed.
- Both versions share the published Tijarat record, logo, form identifiers and screenshots. English page content is edited in Pages. Maintain Urdu block copy in `src/content/tijarat-ur.ts` and bilingual controls in the Tijarat components. The source UI screenshots remain in English. The form asks for name, email and an optional note. Disabled service, budget and company fields are retained in the CMS. The product pages offer WhatsApp and email with no phone action.
- Keep the anchors `business-types`, `features`, `tijarat-screens`, `tijarat-questions` and `tijarat-demo`. Business links match gallery images by filename. The dashboard and customers views come from the same fictional desktop archive as the original four screens. The three reporting views use the local sample-data screenshots from Tijarat’s 3 December 2026 report preview. The stock activity, gross margin and trial balance source files match the SHA-256 values in its manifest. Layouts can differ across releases.
- Tijarat routes demo requests to 0308 9339150 through `https://wa.me/923089339150`. The number and localized prefilled messages live in `src/lib/tijarat-demo.ts`. Other pages keep their own contacts in site settings.

## Reproducing the preview

Use an existing local CMS with the portfolio media and shared sections. The following commands generate review plans without applying editorial changes.

```sh
npm run content:refresh -- --design=site
npm run content:refresh -- --design=tijarat
```

Review the changes under `.work/design-*-content-refresh-plan.json` before adding `--apply` to either local command. The general content refresh and the older HR refresh can restore earlier page copy. Use the scoped plans for this design and review any later edits before applying them again. A future release needs the corresponding reviewed CMS updates alongside the frontend. No schema migration was added.

## Local verification

The production build and 37 tests passed. All 31 local sitemap routes returned 200 with one main heading and a canonical link. Browser checks covered both languages at 320, 390, 768, 1024, 1440 and 1920 pixels. They included all nine tour screens, each business shortcut, localized form validation, a simulated successful submission and the encoded WhatsApp links. The local contact API rejected an invalid name and email. No real enquiry or WhatsApp message was sent.
