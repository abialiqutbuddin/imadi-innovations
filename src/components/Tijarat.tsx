import type { Document } from '@/lib/content'
import { populated } from '@/lib/content'
import { TijaratVideoDialog } from './TijaratVideo'
import { SocialIcon } from './Footer'
import { TijaratAppLink } from './TijaratTrialActions'

export function WhatsAppLink({ href, ur }: { href: string; ur: boolean }) {
  return (
    <a
      aria-label={ur ? 'واٹس ایپ پر ڈیمو لیں' : 'WhatsApp for a demo'}
      className="whatsapp-demo"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <SocialIcon label="WhatsApp" />
      {ur ? 'واٹس ایپ پر ڈیمو لیں' : 'WhatsApp for a demo'}
    </a>
  )
}

export function TijaratHero({ block: b, ur }: { block: Document; ur: boolean }) {
  // Published pages can still have the original launch headline. Preserve custom CMS edits.
  const original =
    !ur && b.title === 'Bill customers. Track stock.' && b.highlight === 'Know who owes you.'
  return (
    <section className="retail-hero" id={b.anchor || undefined}>
      <div className="studio-wrap">
        <h1>
          {original
            ? 'Billing and stock for your shop'
            : [b.title, b.highlight].filter(Boolean).join(' ')}
        </h1>
        <p>
          {original || ur ? (
            <>
              <span className="trial-desktop-intro">
                {ur
                  ? b.description
                  : 'Make invoices, track stock and see what customers owe you. Use Tijarat online or keep billing offline with the desktop app.'}
              </span>
              <span className="trial-mobile-intro">
                {ur
                  ? 'کمپیوٹر پر آن لائن یا آف لائن بل بنائیں۔ موبائل ایپ پر آپ صرف فروخت، اسٹاک اور بقایا جات دیکھ سکتے ہیں۔'
                  : 'Bill on your computer, even offline with the desktop app. The mobile app is view-only for sales, stock and balances.'}
              </span>
            </>
          ) : (
            b.description
          )}
        </p>
        <div className="trial-actions">
          <TijaratAppLink ur={ur} placement="hero">
            {ur ? '14 دن مفت آزمائیں' : 'Try free for 14 days'}
          </TijaratAppLink>
          <TijaratVideoDialog ur={ur} />
        </div>
        <div className="trial-reassurance">
          {ur ? 'کارڈ یا ادائیگی کی ضرورت نہیں۔' : 'No card or payment required.'}{' '}
          <a href="#tijarat-pricing">{ur ? 'قیمتیں دیکھیں' : 'See pricing'}</a>
        </div>
      </div>
    </section>
  )
}

export function TijaratFeatures({ block: b }: { block: Document }) {
  return (
    <section className="studio-section retail-features" id={b.anchor}>
      <div className="studio-wrap">
        <h2>{b.title}</h2>
        <dl>
          {populated(b.items).map((item) => (
            <div key={item.id || item.title}>
              <dt>{item.title}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function TijaratQuestions({ block: b, ur }: { block: Document; ur: boolean }) {
  return (
    <section className="studio-section retail-questions" id={b.anchor}>
      <div className="studio-wrap">
        <div>
          <h2>{b.title}</h2>
          <a className="studio-link" href="#tijarat-demo">
            {ur ? 'مدد چاہیے؟' : 'Need a hand?'} <span aria-hidden>↓</span>
          </a>
        </div>
        <div>
          <details name="tijarat-questions">
            <summary>{ur ? 'مفت آزمائش کیسے شروع کروں؟' : 'How do I start my free trial?'}</summary>
            <p>
              {ur
                ? 'مفت آزمائش کے لنک پر کلک کریں، اکاؤنٹ بنائیں اور اپنے رابطے کی تصدیق کریں۔ پلان منتخب کرتے وقت مفت آزمائش چنیں۔ کارڈ یا ادائیگی کی ضرورت نہیں۔'
                : 'Follow the free trial link, create an account and verify your contact details. Choose Free Trial when you see the plans. No card or payment is required.'}
            </p>
          </details>
          <details name="tijarat-questions">
            <summary>{ur ? '14 دن کے بعد کیا ہوگا؟' : 'What happens after 14 days?'}</summary>
            <p>
              {ur
                ? 'استعمال جاری رکھنے کے لیے بامعاوضہ پلان منتخب کریں۔ خود بخود کوئی رقم نہیں کٹے گی۔'
                : 'Choose a paid plan to continue using Tijarat. You won’t be charged automatically.'}{' '}
              <a href="#tijarat-pricing">{ur ? 'قیمتیں دیکھیں' : 'See pricing'}.</a>
            </p>
          </details>
          {populated(b.items).map((item) => (
            <details key={item.id || item.title} name="tijarat-questions">
              <summary>{item.title}</summary>
              <p>
                {['How much does Tijarat cost?', 'تجارت سافٹ ویئر کی قیمت کیا ہے؟'].includes(
                  item.title,
                ) ? (
                  <>
                    {ur
                      ? 'ماہانہ اور سالانہ پلانز اوپر دیکھیں۔ FBR اور دیگر اضافی سہولیات کی قیمت الگ ہو سکتی ہے۔'
                      : 'Compare the monthly and yearly plans above. FBR and other optional add-ons may cost extra.'}{' '}
                    <a href="#tijarat-pricing">{ur ? 'پلانز دیکھیں' : 'View plans'}.</a>
                  </>
                ) : (
                  item.description
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
