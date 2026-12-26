import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { getDocument, getSettings } from '@/lib/cms'
import { mediaURL, type Document } from '@/lib/content'
import { documentMetadata, organizationSchema, siteOrigin } from '@/lib/seo'
import { demoLink, tijaratPaths, type Language } from '@/lib/tijarat-demo'
import { tijaratAppOrigin } from '@/lib/tijarat-signup'
import { SocialIcon } from '@/components/Footer'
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
  ].filter(([anchor]) => anchor === 'tijarat-pricing' || blocks.some((b) => b.anchor === anchor))
  const supportEmail = 'tijarat@imadi-innovations.com'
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
              {links.map(([anchor, label]) => (
                <a key={anchor} href={'#' + anchor}>
                  {label}
                </a>
              ))}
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
            <div className="product-footer__main">
              <div className="product-footer__brand">
                <a className="product-footer__logo" href="#main-content" aria-label="Tijarat">
                  <Picture
                    className="retail-mark"
                    media={mediaURL(logo)}
                    fallback="/company/tijarat-logo.png"
                    alt=""
                    sizes="48px"
                  />
                  <strong lang="en">Tijarat</strong>
                </a>
                <p>
                  {ur ? 'بلنگ، اسٹاک اور کاروباری حساب ایک جگہ۔' : 'Billing, stock and accounts for your business.'}
                </p>
                <a className="product-footer__company" href={siteOrigin()}>
                  {ur ? (
                    <span><bdi lang="en">{settings.companyName || 'Imadi Innovations'}</bdi> کی پیشکش</span>
                  ) : (
                    <>A product by {settings.companyName || 'Imadi Innovations'}</>
                  )}
                </a>
              </div>
              <nav className="product-footer__group" aria-label={ur ? 'تجارت کے لنکس' : 'Explore Tijarat'}>
                <h2>{ur ? 'تجارت دیکھیں' : 'Explore Tijarat'}</h2>
                <ul>
                  {links.map(([anchor, label]) => (
                    <li key={anchor}><a href={'#' + anchor}>{label}</a></li>
                  ))}
                  <li><TijaratAppLink ur={ur} route="login" placement="footer" /></li>
                </ul>
              </nav>
              <div className="product-footer__group product-footer__contact">
                <h2>{ur ? 'رابطہ کریں' : 'Contact us'}</h2>
                <a href={demoLink(language)} target="_blank" rel="noopener noreferrer">
                  <SocialIcon label="WhatsApp" />
                  {ur ? 'واٹس ایپ پر ڈیمو لیں' : 'WhatsApp for a demo'}
                </a>
                <a href={'mailto:' + supportEmail}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span dir="ltr">{supportEmail}</span>
                </a>
              </div>
            </div>
            <div className="product-footer__bottom">
              <p dir="ltr">© {new Date().getFullYear()} <span lang="en">Tijarat</span></p>
              <nav aria-label={ur ? 'قانونی معلومات' : 'Legal information'}>
                <a href={new URL('/privacy-policy', tijaratAppOrigin).href}>
                  {ur ? 'رازداری کی پالیسی' : 'Privacy policy'}
                </a>
                <a href={new URL('/delete-account', tijaratAppOrigin).href}>
                  {ur ? 'اکاؤنٹ حذف کرنے کی معلومات' : 'Account deletion'}
                </a>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
