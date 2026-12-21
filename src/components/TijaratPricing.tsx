'use client'

import { use, useState } from 'react'
import { demoLink } from '@/lib/tijarat-demo'
import type { TijaratPlan } from '@/lib/tijarat-signup'
import { TijaratAppLink } from './TijaratTrialActions'

const money = (value: number) =>
  new Intl.NumberFormat('en-PK', { maximumFractionDigits: 2 }).format(value)

export function TijaratPricing({
  ur,
  catalogue,
}: {
  ur: boolean
  catalogue: Promise<TijaratPlan[]>
}) {
  const plans = use(catalogue)
  const [annual, setAnnual] = useState(false)
  return (
    <div className="studio-wrap">
      <div className="trial-section-heading">
        <div>
          <h2 id="trial-pricing-title">
            {ur ? 'آزمائش کے بعد کی قیمتیں' : 'Pricing after your trial'}
          </h2>
          <p>
            {ur
              ? 'ایک دکان، دو صارفین اور دو ڈیوائسز کے لیے بزنس پلان کی سہولیات 14 دن مفت آزمائیں۔'
              : 'Try Business features free for 14 days with one store, two users and two devices.'}
          </p>
        </div>
        {plans.length > 0 && (
          <div
            className="trial-billing-switch"
            role="group"
            aria-label={ur ? 'ادائیگی کی مدت' : 'Billing period'}
          >
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
              {ur ? 'ماہانہ' : 'Monthly'}
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
              {ur ? 'سالانہ' : 'Yearly'}
            </button>
          </div>
        )}
      </div>
      {plans.length ? (
        <div className="trial-plan-grid" aria-live="polite" aria-atomic="true">
          {plans.map((plan) => (
            <article className="trial-plan" key={plan.id}>
              <h3>
                <bdi lang="en">{plan.name}</bdi>
              </h3>
              <div className="trial-cost">
                <p className="trial-plan-price">
                  <bdi dir="ltr">
                    <span>PKR</span> {money(annual ? plan.yearlyPrice : plan.monthlyPrice)}
                  </bdi>
                </p>
                <p className="trial-plan-period">
                  {annual
                    ? ur
                      ? 'سالانہ ادائیگی'
                      : 'per year'
                    : ur
                      ? 'ماہانہ ادائیگی'
                      : 'per month'}
                </p>
              </div>
              <ul>
                {plan.users !== null && (
                  <li>
                    {plan.users} {ur ? 'صارفین' : 'users'}
                  </li>
                )}
                {plan.devices !== null && (
                  <li>
                    {plan.devices} {ur ? 'ڈیوائسز' : 'devices'}
                  </li>
                )}
                {plan.warehouses !== null && (
                  <li>
                    {plan.warehouses}{' '}
                    {ur ? 'گودام' : plan.warehouses === 1 ? 'warehouse' : 'warehouses'}
                  </li>
                )}
              </ul>
              <div className="trial-includes">
                {plan.offline && !plans.every((p) => p.offline) && (
                  <span>{ur ? 'ڈیسک ٹاپ پر آف لائن بلنگ' : 'Offline desktop billing'}</span>
                )}
                {plan.name === 'Starter' && (
                  <span>
                    {ur ? 'روزمرہ بلنگ اور بنیادی رپورٹیں' : 'Billing, stock & basic reports'}
                  </span>
                )}
                {plan.advancedAccounting && (
                  <span>
                    {ur ? 'تفصیلی اکاؤنٹنگ اور رپورٹیں' : 'Advanced accounting & reports'}
                  </span>
                )}
                {plan.businessAI && (
                  <span>{ur ? 'کاروباری معلومات پر AI سے سوالات' : 'Business AI chat'}</span>
                )}
                {!plan.fbr && plans.some((p) => p.fbr) && (
                  <span className="trial-plan-addon">
                    {ur ? 'FBR الگ بامعاوضہ سہولت ہے' : 'FBR available as a paid add-on'}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="trial-pricing-unavailable">
          <p>
            {ur
              ? 'قیمتیں فی الحال دستیاب نہیں ہیں۔ مفت آزمائش شروع کریں یا واٹس ایپ پر قیمت پوچھیں۔'
              : 'You can still start your free trial while prices are unavailable.'}
          </p>
          <a href={demoLink(ur ? 'ur' : 'en')}>
            {ur ? 'واٹس ایپ پر قیمت پوچھیں' : 'Ask about pricing on WhatsApp'}
          </a>
        </div>
      )}
      <div className="trial-pricing-footer">
        {plans.length > 0 && (
          <p>
            {plans.every((plan) => plan.offline) &&
              (ur
                ? 'تمام پلانز میں ڈیسک ٹاپ پر آف لائن بلنگ شامل ہے۔ '
                : 'Every plan includes offline desktop billing. ')}
            {plans.every((plan) => !plan.fbr) &&
              (ur ? 'ایف بی آر انوائسنگ کی فیس الگ ہے۔' : 'FBR invoicing is a paid add-on.')}
          </p>
        )}
        <TijaratAppLink ur={ur} placement="pricing" />
      </div>
    </div>
  )
}
