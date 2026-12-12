import type { Document } from '@/lib/content'
import { mediaURL, populated } from '@/lib/content'
import { ArrowLink } from './Studio'
import { Picture } from './ui'
import { SocialIcon } from './Footer'

export function WhatsAppLink({
  href,
  ur,
  compact = false,
}: {
  href: string
  ur: boolean
  compact?: boolean
}) {
  return (
    <a
      aria-label={ur ? 'واٹس ایپ پر ڈیمو لیں' : 'WhatsApp for a demo'}
      className="whatsapp-demo"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SocialIcon label="WhatsApp" />
      {compact ? (ur ? 'ڈیمو' : 'Demo') : ur ? 'واٹس ایپ پر ڈیمو لیں' : 'WhatsApp for a demo'}
    </a>
  )
}

export function TijaratHero({
  block: b,
  ur,
  href,
}: {
  block: Document
  ur: boolean
  href?: string
}) {
  return (
    <section className="retail-hero" id={b.anchor || undefined}>
      <div className="studio-wrap studio-intro">
        <div className="studio-copy">
          <p className="overline">{b.eyebrow}</p>
          <h1>
            {b.title} <span>{b.highlight}</span>
          </h1>
          <p>{b.description}</p>
          <div className="studio-actions">
            {href ? (
              <WhatsAppLink ur={ur} href={href} />
            ) : (
              <ArrowLink action={b.primaryAction} solid />
            )}
            <ArrowLink action={b.secondaryAction} />
          </div>
        </div>
        <div className="retail-stage">
          <div className="retail-bars" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <a
            href={mediaURL(b.image, '/company/projects/tijarat-invoices.webp')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              ur ? 'بلوں کی تصویر بڑی کر کے دیکھیں' : 'Open the Tijarat invoice screen at full size'
            }
          >
            <Picture
              media={mediaURL(b.image)}
              fallback="/company/projects/tijarat-invoices.webp"
              priority
              sizes="(max-width:850px) 90vw, 50vw"
              alt={ur ? 'تجارت میں بلوں کی فہرست' : 'Tijarat invoice list'}
            />
          </a>
          <a className="retail-more" href="#business-types">
            {ur ? 'آپ کے کاروبار کے لیے' : 'Find your business type'} <span aria-hidden>↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}

const icons = [
  'M5 21V3l3 2 4-2 4 2 3-2v18l-3-2-4 2-4-2-3 2Zm4-12h6m-6 5h3',
  'M3 7l9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M7.5 4.5l9 5',
  'M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 16a2 2 0 0 1 2-2h14M9 8h6M9 12h4',
  'M3 3V21H21 M8 16V11 M13 16V5 M18 16V8',
]
export function TijaratFeatures({ block: b }: { block: Document }) {
  return (
    <section className="studio-section retail-features" id={b.anchor}>
      <div className="studio-wrap">
        <p className="overline">{b.eyebrow}</p>
        <h2>{b.title}</h2>
        <div className="retail-columns">
          {populated(b.items).map((item, i) => (
            <article className="reveal" key={item.id || item.title}>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d={icons[i % icons.length]} />
              </svg>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TijaratQuestions({ block: b }: { block: Document }) {
  return (
    <section className="studio-section retail-questions" id={b.anchor}>
      <div className="studio-wrap">
        <h2>{b.title}</h2>
        <div>
          {populated(b.items).map((item) => (
            <details key={item.id || item.title} name="tijarat-questions">
              <summary>{item.title}</summary>
              <p>{item.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
