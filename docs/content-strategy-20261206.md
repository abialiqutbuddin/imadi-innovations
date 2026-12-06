# Website and company-profile content revision

Reviewed and implemented locally on 6 December 2026. Nothing was deployed.

## What the reference companies write

The research focused on how established software companies explain their offer: the role of a heading, the paragraph beneath it, the transition into services, and the evidence used in project stories. It informed the writing structure; competitor copy and company credentials were not reused.

| Reference | Material inspected | Content pattern | Application to Imadi |
| --- | --- | --- | --- |
| [Netguru](https://www.netguru.com/) and its [web-development service page](https://www.netguru.com/services/web-development) | Homepage and a service page | A short positioning headline is followed by a paragraph naming the audience, offering and delivery coverage. Service headings have explanatory descriptions. Project entries explain the work and its value. | The homepage now explains the offer beneath its headline. Each service has a full introduction, descriptive benefit paragraphs and relevant project examples. |
| [10Pearls](https://10pearls.com/) and [About](https://10pearls.com/about/) | Homepage, expertise sections, project cards and company narrative | The opening establishes the company's role. Expertise, business problems and project evidence develop that position. The About page explains the company in connected prose. | Give Imadi a coherent company introduction, clarify what a buyer can engage us for, and explain project needs before listing features. |
| [Thoughtworks](https://www.thoughtworks.com/what-we-do) | Services overview | Starts from business concerns, then connects them to capabilities and relevant work. Service descriptions explain what a capability makes possible. | Describe the business purpose of web, mobile, desktop and integration work. Keep implementation detail deeper in the case studies. |
| [EPAM company overview, September 2025](https://www.epam.com/content/dam/epam/free_library/EPAM_Corporate_Overview_Sept_25.pdf) | Public 11-page profile, especially the company narrative, approach, industries and project examples | Introduces the company and its perspective in paragraphs, groups capabilities under clear labels, and supports the offer with specific examples before the contact close. | The PDF now develops a narrative from company introduction to capabilities, project evidence, products, collaboration and contact. |
| [Endava company overview](https://assets.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-14/documents/704291/222931471840855-sfia-rate-card-2022-05-17-1153.pdf) | Public company overview and capability pages in the UK Digital Marketplace submission | Combines a positioning paragraph with a capability overview, followed by descriptions of what each service does for a customer. | Pair clear service titles with complete explanations. This 2022 document was used for its editorial structure; its historical company figures and rates were not used. |

These are patterns observed in the selected materials, rather than claims that every page follows an identical template. Some references emphasize AI, global scale, awards or quantified outcomes. Imadi's copy makes no corresponding claim without its own evidence.

## What was weak in the previous copy

- The homepage named the business categories but gave visitors little explanation of why those services and products were useful.
- Many descriptions read as short lists of records, modules or project-scoping instructions. The reader had to infer their business purpose.
- Service introductions were stored in the CMS but hidden on pages that also had benefit cards. Those cards used very short replacement text instead of the fuller descriptions.
- Selected-work introductions were missing or hidden, leaving project names and screenshots without enough context.
- The profile compressed the offer into labels and feature lists. It needed a clearer company narrative and an explanation of the business need behind each example.
- Product pages gave too much early attention to scoping and commercial qualifications, before demonstrating the product's practical use.

## The revised writing structure

**Positioning:** Imadi's core business is custom business software for clients. Our Own Products is a supporting offering. Product names are grouped there, with their dedicated detail pages, rather than repeated in the company introduction, service messaging or contact copy.

**Headline:** Give the reader a clear reason to continue. Keep it short enough to work within the existing visual identity.

**Introductory paragraph:** Explain the audience, offer and practical value in connected sentences. The heading and paragraph have different jobs; the paragraph should develop the idea.

**Supporting sections:** Use a title and explanatory paragraph for each service, benefit or product area. Describe what the user can accomplish and how the relevant information connects.

**Project evidence:** Introduce the application, explain the business challenge, describe Imadi's solution, and then show the workflows and actual interface. Preserve source-supported detail without inventing measured outcomes.

**Next step:** Offer a relevant action, such as discussing a project, viewing a case study or requesting a product demonstration.

Editorial length targets are approximately 30-50 words for a website hero introduction, 50-75 for a service overview, 20-35 for a supporting description, and 30-60 for a case-study challenge or solution. They are writing targets, not rigid templates or measurements attributed to competitors. The PDF uses shorter paragraphs to suit a presentation format, with body text kept at 17 points or larger except labels, captions and contact links.

## Website content

Revised the homepage, About, Services, Projects, Insights introduction, Contact, Products, Tijarat and HR Portal; all five service pages; and all twelve project introductions. Shared contact, FAQ, CTA and footer content now follow the same voice. The social preview and metadata reflect the new messaging.

The service-page renderer now displays the full service introduction beside its benefits. Project-section introductions remain visible. The homepage groups the owned products into one supporting section; the general project listings focus on client work. The existing product case-study URL is retained. Existing screenshots, visual identity, navigation behavior and form validation are retained.

The shared core copy is `src/content/brand-copy.json`. It feeds the existing local CMS refresh workflow and the PDF generator. Published CMS records remain editable; the frontend does not silently replace their copy at render time. The local refresh script preserves unpublished drafts and refuses remote database writes.

## Company profile

The deliverable is `output/pdf/Imadi Innovations - Company Profile.pdf`, with 16 slides at 960 x 540 points, an exact 16:9 ratio.

1. Company introduction and positioning
2. Company overview: custom business software and the delivery approach
3. Web, mobile and desktop services
4. SaaS development, AI and system integration
5. Selected-work overview
6. DockiShip: business need and solution
7. eClinicAssist: business need and solution
8. PMO Karachi: business need and solution
9. LyncHR: business need and solution
10. Broader portfolio
11. Messaging, AI and attendance integration examples
12. Tijarat: audience and connected business use
13. Tijarat HR Portal: people operations and company setup
14. The delivery approach
15. Starting a custom software engagement
16. Contact details and website QR code

The profile uses the original Imadi logo, supplied fonts, Figma colors and artwork, and eleven distinct actual application screenshots. Demonstration records are identified. No client testimonial, certification, company size, founding date, price or quantified performance result has been invented.

## Local verification

- Type checking and the existing 31 tests passed.
- The local CMS refresh was applied and checked for pending changes.
- Every PDF slide was rendered and inspected; text bounds, text intersections, page dimensions, screenshot proportions, embedded text fonts, bookmarks and link annotations were checked.
- Desktop and mobile browser review and route checks are recorded under `.work/content-revision-20261206/`.

The previous website sources, local SQLite database and 15-slide PDF were backed up under `.work/content-revision-20261206/before/`. This work remains local and uncommitted.
