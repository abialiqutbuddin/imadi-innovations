'use client'

import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { tijaratAppLink } from '@/lib/tijarat-signup'

export function TijaratAppLink({
  route = 'signup',
  ur,
  placement,
  children,
}: {
  route?: 'signup' | 'login'
  ur: boolean
  placement: string
  children?: ReactNode
}) {
  const search = useSearchParams()
  return (
    <a
      href={tijaratAppLink(route, search.toString())}
      className={route === 'signup' ? 'trial-button' : 'trial-login'}
      data-tijarat-action={route}
      data-tijarat-placement={placement}
    >
      {children ||
        (route === 'login'
          ? ur
            ? 'لاگ اِن'
            : 'Log in'
          : ur
            ? 'مفت آزمائش شروع کریں'
            : 'Start free trial')}
      {route === 'signup' && (
        <svg
          className="trial-arrow"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M4 12h15m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  )
}

export function CopyTrialLink({ ur }: { ur: boolean }) {
  const search = useSearchParams()
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle')
  const href = tijaratAppLink('signup', search.toString())
  return (
    <div className="trial-copy">
      <button
        type="button"
        className="trial-copy-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(href)
            setState('copied')
          } catch {
            setState('manual')
          }
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
        {ur ? 'سائن اپ لنک کاپی کریں' : 'Copy signup link'}
      </button>
      <span role="status">
        {state === 'copied'
          ? ur
            ? 'لنک کاپی ہو گیا۔ اپنے کمپیوٹر پر کھولیں۔'
            : 'Link copied. Open it on your computer.'
          : ''}
      </span>
      {state === 'manual' && (
        <label className="trial-copy-fallback">
          {ur ? 'یہ لنک منتخب کر کے کاپی کریں:' : 'Select and copy this link:'}
          <input
            readOnly
            value={href}
            dir="ltr"
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      )}
    </div>
  )
}
