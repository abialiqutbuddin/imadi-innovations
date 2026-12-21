import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { getDocument, getSettings } from '@/lib/cms'
import { mediaURL, type Document } from '@/lib/content'
import { documentMetadata, organizationSchema, siteOrigin } from '@/lib/seo'
import { tijaratPaths, type Language } from '@/lib/tijarat-demo'
import { DraftBanner } from '@/components/Preview'
import { StructuredData } from '@/components/StructuredData'
import { Picture } from '@/components/ui'
import { TijaratAppLink } from '@/components/TijaratTrialActions'
import { LanguageSwitch } from '@/components/TijaratDemo'
import '../(frontend)/styles.css'
import '@/components/figma-layout.css'
import '@/components/figma-motion.css'
import '@/components/figma-revision.css'
import '@/components/form-controls.css'
import '@/components/site.css'
import '@/components/tijarat.css'

export async function tijaratMetadata(language: Language): Promise<Metadata> {
  const [page, settings] = await Promise.all([getDocument('pages', 'tijarat'), getSettings()])
  if (!page) return {}
  const ur = language === 'ur'
  const metadata = documentMetadata(
    'pages',
    ur
      ? {
          ...page,
          seo: {
            ...page.seo,
            title: 'تجارت | دکان اور ہول سیل کے لیے بلنگ اور اسٹاک سافٹ ویئر',
            description:
              'بل بنائیں، اسٹاک دیکھیں اور ادھار کا حساب رکھیں۔ انٹرنیٹ کے بغیر بھی ڈیسک ٹاپ پر بلنگ کریں۔ 14 دن مفت آزمائیں، کارڈ کی ضرورت نہیں۔',
          },
        }
      : page,
    settings,
  )
  const canonical = tijaratPaths[language]
  const hero = page.layout.find((b: Document) => b.blockType === 'hero' && b.enabled !== false)
  const images = [
    {
      url: mediaURL(page.seo?.image || hero?.image, '/company/projects/tijarat-invoices.webp'),
      alt: ur ? 'تجارت میں بلوں کی فہرست' : 'Tijarat invoices',
    },
  ]
  return {
    ...metadata,
    metadataBase: new URL(siteOrigin()),
    alternates: {
      canonical,
      languages: {
        'en-PK': tijaratPaths.en,
        'ur-PK': tijaratPaths.ur,
        'x-default': tijaratPaths.en,
      },
    },
    openGraph: {
      ...metadata.openGraph,
      url: canonical,
      locale: ur ? 'ur_PK' : 'en_PK',
      alternateLocale: ur ? 'en_PK' : 'ur_PK',
      images,
    },
    twitter: { ...metadata.twitter, images },
  }
}

export async function TijaratLayout({
  children,
  language,
}: {
  children: React.ReactNode
  language: Language
}) {
  const [page, settings, draft] = await Promise.all([
    getDocument('pages', 'tijarat'),
    getSettings(),
    draftMode(),
  ])
  const ur = language === 'ur'
  const blocks: Document[] = page?.layout?.filter((b: Document) => b.enabled !== false) || []
  const logo = blocks.find((b) => b.blockType === 'product')?.logo
  const links = [
    ['tijarat-screens', ur ? 'اسکرینیں' : 'Explore the app'],
    ['tijarat-pricing', ur ? 'قیمتیں' : 'Pricing'],
    ['tijarat-questions', ur ? 'عام سوالات' : 'FAQs'],
  ]
  return (
    <html lang={language} dir={ur ? 'rtl' : 'ltr'} data-scroll-behavior="smooth">
      <body>
        <StructuredData data={organizationSchema(settings)} />
        <a className="skip-link" href="#main-content">
          {ur ? 'صفحے کا مواد دیکھیں' : 'Skip to content'}
        </a>
        {draft.isEnabled && <DraftBanner labels={settings.labels} />}
        <header className="product-nav">
          <div className="studio-wrap">
            <a className="retail-brand" href="#main-content" aria-label="Tijarat">
              <Picture
                className="retail-mark"
                media={mediaURL(logo)}
                fallback="/company/tijarat-logo.png"
                alt=""
                priority
                sizes="48px"
              />
              <strong lang="en">Tijarat</strong>
            </a>
            <nav aria-label={ur ? 'تجارت' : 'Tijarat'}>
              {links.map(
                ([anchor, label]) =>
                  (anchor === 'tijarat-pricing' || blocks.some((b) => b.anchor === anchor)) && (
                    <a key={anchor} href={'#' + anchor}>
                      {label}
                    </a>
                  ),
              )}
            </nav>
            <LanguageSwitch language={language} />
            <TijaratAppLink ur={ur} route="login" placement="header" />
            <TijaratAppLink ur={ur} placement="header">
              {ur ? 'مفت آزمائیں' : 'Start free trial'}
            </TijaratAppLink>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer className="product-footer site-footer">
          <div className="studio-wrap">
            <a href="/" lang="en" dir="ltr">
              Tijarat by {settings.companyName}
            </a>
            {settings.contact?.email && (
              <a dir="ltr" href={'mailto:' + settings.contact.email}>
                {settings.contact.email}
              </a>
            )}
            <a href="/privacy">{ur ? 'رازداری کی پالیسی (انگریزی)' : 'Privacy policy'}</a>
          </div>
        </footer>
      </body>
    </html>
  )
}
