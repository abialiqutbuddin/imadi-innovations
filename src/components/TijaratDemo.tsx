'use client'

import { useEffect, useState } from 'react'
import { mediaURL, populated, type Document } from '@/lib/content'
import { getImageProps } from 'next/image'
import { Picture } from './ui'
import { useSearchParams } from 'next/navigation'
import { tijaratPaths, type Language } from '@/lib/tijarat-demo'
import { tijaratCampaign } from '@/lib/tijarat-signup'

export function LanguageSwitch({ language }: { language: Language }) {
  const query = useSearchParams()
  const next = language === 'ur' ? 'en' : 'ur'
  const campaign = tijaratCampaign(query.toString())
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
    tasks: [
      ['invoices', 'Check paid and unpaid bills', 'ادا شدہ اور بقایا بل دیکھیں'],
      ['customers', 'Collect an outstanding balance', 'گاہک سے بقایا رقم وصول کریں'],
      ['inventory', 'Find items to restock', 'کم اسٹاک والی چیزیں دیکھیں'],
    ],
  },
  {
    label: ['Wholesale', 'ہول سیل'],
    tasks: [
      ['orders', 'Track open orders and delivery', 'آرڈر اور ترسیل کی صورتِ حال دیکھیں'],
      ['purchases', 'Check what you owe suppliers', 'سپلائرز کے بقایا جات دیکھیں'],
      ['customers', 'Review a buyer’s credit limit', 'خریدار کے ادھار کی حد دیکھیں'],
    ],
  },
  {
    label: ['Multiple stores', 'کئی دکانیں'],
    tasks: [
      ['dashboard', 'Review sales and collections', 'فروخت اور وصولیاں دیکھیں'],
      ['movement', 'Trace stock movements', 'اسٹاک میں تبدیلیاں دیکھیں'],
      ['margin', 'Compare daily gross profit', 'روزانہ کے منافع کا موازنہ کریں'],
    ],
  },
]

type TourProps = { block: Document; ur: boolean; business?: Document }

const categories = [
  {
    label: ['All businesses', 'تمام کاروبار'],
    tasks: [],
  },
  ...businesses,
]

export function ScreenTour({ block: b, ur, business }: TourProps) {
  const [category, setCategory] = useState(0)
  const [selected, select] = useState('tijarat-dashboard.webp')
  const [zoomed, setZoomed] = useState(false)
  const order = Object.keys(screens)
  const rank = (item: Document) => {
    const index = order.indexOf(item.image?.filename)
    return index < 0 ? order.length : index
  }
  const images = populated(b.images)
    .filter((item) => mediaURL(item.image))
    .sort((a, b) => rank(a) - rank(b))
  const tasks = categories[category].tasks
  const choices =
    category === 0
      ? images
      : tasks.flatMap(([key]) =>
          images.filter((item) => item.image.filename === 'tijarat-' + key + '.webp'),
        )
  const visible = choices.length ? choices : images
  const screen = visible.find((item) => item.image.filename === selected) || visible[0]
  if (!screen) return null
  const label = (item: Document) =>
    screens[item.image?.filename]?.[ur ? 1 : 0] ||
    (ur ? 'اسکرین ' : 'Screen ') + (images.indexOf(item) + 1)
  const chooseScreen = (filename: string) => {
    select(filename)
    setZoomed(false)
  }
  const moveScreen = (step: -1 | 1) => {
    const next = (visible.indexOf(screen) + step + visible.length) % visible.length
    chooseScreen(visible[next].image.filename)
  }

  return (
    <section id={b.anchor} className="retail-tour" aria-label={b.title}>
      <div className="studio-wrap" id={business?.anchor}>
        <div className="tour-controls">
          <div className="screen-switch" role="group" aria-label={b.title}>
            {visible.slice(0, 5).map((item) => (
              <button
                type="button"
                key={item.image.filename}
                aria-pressed={screen === item}
                onClick={() => chooseScreen(item.image.filename)}
              >
                {label(item)}
              </button>
            ))}
          </div>
          <select
            className="tour-picker"
            aria-label={ur ? 'اسکرین منتخب کریں' : 'Choose a screen'}
            value={screen.image.filename}
            onChange={(e) => chooseScreen(e.target.value)}
          >
            {visible.map((item) => (
              <option key={item.image.filename} value={item.image.filename}>
                {label(item)}
              </option>
            ))}
          </select>
          {visible.length > 5 && (
            <select
              className="tour-more"
              aria-label={ur ? 'مزید اسکرینیں' : 'More screens'}
              value={visible.slice(0, 5).includes(screen) ? '' : screen.image.filename}
              onChange={(e) => chooseScreen(e.target.value)}
            >
              <option value="" disabled>
                {ur ? 'مزید' : 'More'}
              </option>
              {visible.slice(5).map((item) => (
                <option key={item.image.filename} value={item.image.filename}>
                  {label(item)}
                </option>
              ))}
            </select>
          )}
          {business && (
            <select
              className="tour-business"
              aria-label={business.title}
              value={category}
              onChange={(e) => {
                setCategory(Number(e.target.value))
                chooseScreen('')
              }}
            >
              {categories.map(({ label }, i) => (
                <option key={label[0]} value={i}>
                  {label[ur ? 1 : 0]}
                </option>
              ))}
            </select>
          )}
        </div>
        <ScreenPreview
          screen={screen}
          task={
            tasks.find(([key]) => screen.image.filename === 'tijarat-' + key + '.webp')?.[
              ur ? 2 : 1
            ]
          }
          label={label}
          ur={ur}
          zoomed={zoomed}
          toggleZoom={() => setZoomed(!zoomed)}
          navigate={visible.length > 1 ? moveScreen : undefined}
        />
      </div>
    </section>
  )
}

const tourSizes = '(max-width: 1160px) 94vw, 1080px'

function ScreenPreview({
  screen,
  zoomed,
  toggleZoom,
  navigate,
  task,
  label,
  ur,
}: {
  screen: Document
  zoomed: boolean
  task?: string
  toggleZoom: () => void
  navigate?: (step: -1 | 1) => void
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
      <div className="tour-stage">
        <div
          className="tour-canvas"
          dir="ltr"
          data-zoomed={zoomed}
          tabIndex={zoomed ? 0 : undefined}
          role="region"
          aria-label={label(active)}
        >
          <div className="tour-paper">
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
              <Picture
                priority
                media={displayed}
                alt={active.caption || label(active)}
                sizes={zoomed ? '1600px' : tourSizes}
              />
            </div>
            {pending && !error && <span className="tour-loading" aria-hidden />}
          </div>
        </div>
        {navigate && (
          <>
            <button
              className="tour-chevron tour-chevron--previous"
              type="button"
              aria-label={ur ? 'پچھلی اسکرین' : 'Previous screen'}
              onClick={() => navigate(-1)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="tour-chevron tour-chevron--next"
              type="button"
              aria-label={ur ? 'اگلی اسکرین' : 'Next screen'}
              onClick={() => navigate(1)}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>
      <div className="tour-toolbar">
        <div>{ur ? 'مثالی ڈیٹا' : 'Sample data'}</div>
        <button type="button" onClick={toggleZoom} aria-pressed={zoomed}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            aria-hidden
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6M7 10h6" />
            {!zoomed && <path d="M10 7v6" />}
          </svg>
          {zoomed ? (ur ? 'اصل سائز' : 'Fit to frame') : ur ? 'بڑا کریں' : 'Zoom in'}
        </button>
      </div>
      <figcaption key={displayed}>
        {error
          ? ur
            ? 'تصویر لوڈ نہیں ہو سکی۔ کوئی اور اسکرین منتخب کریں۔'
            : 'This image could not load. Choose another screen.'
          : (!pending && task) || active.caption || active.image?.alt}
      </figcaption>
    </figure>
  )
}
