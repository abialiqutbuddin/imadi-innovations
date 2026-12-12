'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { mediaURL, populated, type Document } from '@/lib/content'
import { getImageProps } from 'next/image'
import { Picture } from './ui'
import { useSearchParams } from 'next/navigation'
import { tijaratPaths, type Language } from '@/lib/tijarat-demo'

export function LanguageSwitch({ language }: { language: Language }) {
  const query = useSearchParams()
  const next = language === 'ur' ? 'en' : 'ur'
  const campaign = new URLSearchParams()
  query.forEach((value, key) => {
    if (/^(utm_[a-z_]+|fbclid)$/i.test(key)) campaign.set(key, value)
  })
  const href = tijaratPaths[next] + (campaign.size ? '?' + campaign.toString() : '')
  return (
    <a className="retail-language" lang={next} hrefLang={next} href={href}>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.6"
        aria-hidden
      >
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4.5" ry="10" />
        <path d="M2 12H22" />
      </svg>
      {next === 'ur' ? 'اردو' : 'English'}
    </a>
  )
}

export function MobileDemo({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('.retail-hero')
    const ending = document.querySelector('#tijarat-demo') || document.querySelector('.site-footer')
    if (!hero || !ending) return
    const observer = new IntersectionObserver(() => {
      setVisible(
        hero.getBoundingClientRect().bottom <= 0 &&
          ending.getBoundingClientRect().top > window.innerHeight,
      )
    })
    observer.observe(hero)
    observer.observe(ending)
    return () => observer.disconnect()
  }, [])
  return visible ? <div className="retail-mobile">{children}</div> : null
}

const screens: Record<string, [string, string]> = {
  'tijarat-dashboard.webp': ['Dashboard', 'ڈیش بورڈ'],
  'tijarat-invoices.webp': ['Invoices', 'بل'],
  'tijarat-customers.webp': ['Customers', 'گاہک'],
  'tijarat-orders.webp': ['Orders', 'آرڈر'],
  'tijarat-inventory.webp': ['Inventory', 'اسٹاک'],
  'tijarat-purchases.webp': ['Purchases', 'خریداری'],
  'tijarat-movement.webp': ['Stock activity', 'اسٹاک کی تفصیل'],
  'tijarat-margin.webp': ['Gross margin', 'مجموعی منافع'],
  'tijarat-trial.webp': ['Trial balance', 'ٹرائل بیلنس'],
}
const businesses = [
  {
    label: ['Retail shop', 'دکان'],
    path: 'M3 10v11h18V10M2 10l2-7h16l2 7M2 10a3.33 3.33 0 0 0 6.66 0 3.34 3.34 0 0 0 6.68 0A3.33 3.33 0 0 0 22 10M9 21v-5h6v5',
    tasks: [
      ['invoices', 'Check paid and unpaid bills', 'ادا شدہ اور بقایا بل دیکھیں'],
      ['customers', 'Collect an outstanding balance', 'گاہک سے بقایا رقم وصول کریں'],
      ['inventory', 'Find items to restock', 'کم اسٹاک والی چیزیں دیکھیں'],
    ],
  },
  {
    label: ['Wholesale', 'ہول سیل'],
    path: 'M2 17V5h12v12H8m-5 0H2m12-9h4l4 5v4h-1m-7 0h2M8 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
    tasks: [
      ['orders', 'Track open orders and delivery', 'آرڈر اور ترسیل کی صورتِ حال دیکھیں'],
      ['purchases', 'Check what you owe suppliers', 'سپلائرز کے بقایا جات دیکھیں'],
      ['customers', 'Review a buyer’s credit limit', 'خریدار کے ادھار کی حد دیکھیں'],
    ],
  },
  {
    label: ['Multiple stores', 'کئی دکانیں'],
    path: 'M3 21V3h12v18M15 9h6v12H2M7 7h1m3 0h.1M7 11h1m3 0h.1M7 15h1m3 0h.1m7-2h.1M18 17h.1',
    tasks: [
      ['dashboard', 'Review sales and collections', 'فروخت اور وصولیاں دیکھیں'],
      ['movement', 'Trace stock movements', 'اسٹاک میں تبدیلیاں دیکھیں'],
      ['margin', 'Compare daily gross profit', 'روزانہ کے منافع کا موازنہ کریں'],
    ],
  },
]

type DemoProps = { block: Document; ur: boolean }
const TourContext = createContext({
  selected: 'tijarat-dashboard.webp',
  select: (_file: string) => {},
})
export function TourProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState('tijarat-dashboard.webp')
  return <TourContext.Provider value={{ selected, select }}>{children}</TourContext.Provider>
}

export function BusinessSelector({ block: b, ur }: DemoProps) {
  const [active, setActive] = useState(0)
  const { select } = useContext(TourContext)
  return (
    <section className="studio-section retail-business" id={b.anchor}>
      <div className="studio-wrap">
        <div>
          <h2>{b.title}</h2>
          <p>{b.description}</p>
        </div>
        <div>
          <div className="business-options" data-active={active} role="group" aria-label={b.title}>
            {businesses.map(({ label, path }, i) => (
              <button
                type="button"
                key={label[0]}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden
                >
                  <path d={path} />
                </svg>
                {label[ur ? 1 : 0]}
              </button>
            ))}
          </div>
          <div className="business-panels" aria-live="polite">
            {businesses.map(({ tasks, label }, index) => (
              <ul
                key={label[0]}
                className="business-tasks"
                inert={index !== active}
                aria-hidden={index !== active}
              >
                {tasks.map(([key, en, text]) => {
                  const file = 'tijarat-' + key + '.webp'
                  return (
                    <li key={key}>
                      <a href="#tijarat-screens" onClick={() => select(file)}>
                        {ur ? text : en}
                        <span>
                          {screens[file][ur ? 1 : 0]} <span aria-hidden>↓</span>
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ScreenTour({ block: b, ur }: DemoProps) {
  const { selected, select } = useContext(TourContext)
  const order = Object.keys(screens)
  const rank = (item: Document) =>
    order.includes(item.image?.filename) ? order.indexOf(item.image.filename) : order.length
  const images = populated(b.images)
    .filter((item) => mediaURL(item.image))
    .sort((a, b) => rank(a) - rank(b))
  const screen = images.find((item) => item.image.filename === selected) || images[0]
  if (!screen) return null
  const label = (item: Document) =>
    screens[item.image?.filename]?.[ur ? 1 : 0] ||
    (ur ? 'اسکرین ' : 'Screen ') + (images.indexOf(item) + 1)
  return (
    <section id={b.anchor} className="studio-section retail-tour">
      <div className="studio-wrap">
        <div>
          <h2>{b.title}</h2>
          <p>{b.description}</p>
          <div
            role="group"
            aria-label={ur ? 'سافٹ ویئر کی اسکرینیں' : 'Application screens'}
            className="screen-switch"
          >
            {images.map((item) => (
              <button
                type="button"
                key={item.id || item.image.filename}
                aria-pressed={screen === item}
                onClick={() => select(item.image.filename)}
              >
                {label(item)}
              </button>
            ))}
          </div>
        </div>
        <ScreenPreview screen={screen} label={label} ur={ur} />
      </div>
    </section>
  )
}

const tourSizes = '(max-width: 850px) 90vw, 54vw'

function ScreenPreview({
  screen,
  label,
  ur,
}: {
  screen: Document
  label: (item: Document) => string
  ur: boolean
}) {
  const [current, setCurrent] = useState(screen)
  const [previous, setPrevious] = useState<Document | null>(null)
  const [failed, setFailed] = useState('')
  const target = mediaURL(screen.image)
  const displayed = mediaURL(current.image)
  const pending = target !== displayed

  useEffect(() => {
    if (!pending) return
    // Decode the same responsive candidate as Picture. A superseded request must
    // never replace a more recent selection, even on a slow connection.
    let cancelled = false
    const { props } = getImageProps({ src: target, alt: '', fill: true, sizes: tourSizes })
    const next = new Image()
    next.sizes = props.sizes || tourSizes
    next.srcset = props.srcSet || ''
    next.src = props.src
    next
      .decode()
      .then(() => {
        if (cancelled) return
        setFailed('')
        setPrevious(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : current)
        setCurrent(screen)
      })
      .catch(() => {
        if (!cancelled) setFailed(target)
      })
    return () => {
      cancelled = true
    }
  }, [pending, target, screen, current])

  const active = pending ? current : screen
  const error = pending && failed === target
  return (
    <figure aria-live="polite" aria-busy={pending && !error}>
      <a
        href={displayed}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          ur
            ? label(active) + ' کی تصویر بڑی کر کے دیکھیں'
            : 'Open ' + label(active) + ' at full size'
        }
      >
        {previous && (
          <div className="tour-backdrop" key={mediaURL(previous.image)} aria-hidden>
            <Picture media={mediaURL(previous.image)} alt="" sizes={tourSizes} />
          </div>
        )}
        <div
          className={previous ? 'tour-current tour-enter' : 'tour-current'}
          key={displayed}
          onAnimationEnd={() => setPrevious(null)}
        >
          <Picture media={displayed} alt={active.caption || label(active)} sizes={tourSizes} />
        </div>
        {pending && !error && <span className="tour-loading" aria-hidden />}
      </a>
      <figcaption key={displayed}>
        {error
          ? ur
            ? 'تصویر لوڈ نہیں ہو سکی۔ کوئی اور اسکرین منتخب کریں۔'
            : 'This image could not load. Choose another screen.'
          : active.caption || active.image?.alt}
      </figcaption>
    </figure>
  )
}
