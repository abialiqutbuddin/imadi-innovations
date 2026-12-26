import Link from 'next/link'
import type { Document } from '@/lib/content'
import { mediaURL, safeHref } from '@/lib/content'

export function SocialIcon({ label }: { label: string }) {
  if (label === 'LinkedIn') return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" /><path d="M7.5 10v7M7.5 7v.5M11 17v-7m0 3c0-4 6-4 6 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  if (label === 'WhatsApp') {
    // BootstrapIcons.whatsapp, the same glyph used in the Tijarat app.
    /*
     * The MIT License (MIT)
     *
     * Copyright (c) 2019-2024 The Bootstrap Authors
     *
     * Permission is hereby granted, free of charge, to any person obtaining a copy
     * of this software and associated documentation files (the "Software"), to deal
     * in the Software without restriction, including without limitation the rights
     * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
     * copies of the Software, and to permit persons to whom the Software is
     * furnished to do so, subject to the following conditions:
     *
     * The above copyright notice and this permission notice shall be included in
     * all copies or substantial portions of the Software.
     *
     * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
     * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
     * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
     * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
     * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
     * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
     * THE SOFTWARE.
     */
    return (
      <svg viewBox="0 0 16 16" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M13.6 2.347Q12.48 1.227 11.013 0.613Q9.547 0 8 0Q5.867 0 4.027 1.067Q2.187 2.133 1.12 3.947Q0.053 5.76 0.053 7.893Q0.053 10.027 1.12 11.893L0 16L4.213 14.88Q5.973 15.84 8 15.84Q10.133 15.84 11.973 14.773Q13.813 13.707 14.88 11.893Q15.947 10.08 15.947 7.947Q15.947 6.347 15.333 4.88Q14.72 3.413 13.6 2.347ZM8 14.507Q6.187 14.507 4.64 13.6L4.373 13.44L1.92 14.133L2.56 11.68L2.4 11.413Q1.387 9.813 1.387 7.973Q1.387 6.133 2.293 4.613Q3.2 3.093 4.693 2.213Q6.187 1.333 8 1.333Q9.333 1.333 10.533 1.84Q11.733 2.347 12.667 3.28Q13.6 4.213 14.107 5.413Q14.613 6.613 14.56 7.947Q14.56 9.707 13.68 11.227Q12.8 12.747 11.28 13.627Q9.76 14.507 8 14.507ZM11.627 9.6Q10.507 9.013 10.293 8.96Q10.08 8.907 10 8.907Q9.92 8.907 9.813 9.013Q9.6 9.333 9.173 9.813Q9.013 9.973 8.747 9.867L8.64 9.813Q7.787 9.44 7.173 8.88Q6.56 8.32 6.08 7.52Q5.973 7.36 6 7.28Q6.027 7.2 6.133 7.093L6.453 6.773Q6.507 6.667 6.613 6.507L6.667 6.453Q6.72 6.293 6.613 6.08L6.027 4.587Q5.92 4.373 5.84 4.32Q5.76 4.267 5.6 4.267H5.173Q4.853 4.267 4.64 4.533Q4.373 4.853 4.213 5.12Q3.947 5.547 3.947 6.16Q3.947 6.773 4.32 7.52Q4.533 7.893 4.8 8.213V8.267Q5.28 8.96 5.867 9.547Q6.987 10.72 8.16 11.2Q8.64 11.413 9.253 11.6Q9.867 11.787 10.56 11.68Q10.88 11.68 11.307 11.387Q11.733 11.093 11.867 10.773Q12 10.453 12.027 10.187Q12.053 9.92 12 9.84Q11.947 9.76 11.733 9.653Z" />
      </svg>
    )
  }
  return <span aria-hidden="true">{label.slice(0, 1)}</span>
}

export function Footer({ settings, services }: { settings: Document; services: Document[] }) {
  const contact = settings.contact || {}
  const navigation = (settings.footerNavigation || settings.navigation || []).filter((item: Document) => item.href !== '/privacy').slice(0, 6)
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <Link href="/" aria-label="Home">
            <img src={mediaURL(settings.footer?.logo, '/figma/footer-mark.svg')} alt={settings.companyName} width={125} height={96} />
          </Link>
          <p>{settings.tagline || settings.description}</p>
          <div className="social-links">
            {(settings.socials || []).map((s: Document) => (
              <a href={safeHref(s.url, '/')} key={s.id || s.label} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                <span className="social-symbol"><SocialIcon label={s.label} /></span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-directory">
          <div className="footer-grid">
            <div>
              <p className="footer-label">{settings.labels?.servicesLink || 'Services'}</p>
              <div className="footer-links">{services.map((s) => <Link href={`/services/${s.slug}`} key={s.id}>{s.title}</Link>)}</div>
            </div>
            <div>
              <p className="footer-label">Industries</p>
              <div className="footer-links">
                <Link href="/projects/dockiship">Logistics</Link>
                <Link href="/projects/eclinicassist">Healthcare</Link>
                <Link href="/projects/lynchr">People operations</Link>
                <Link href="/projects/pmo-karachi">Events</Link>
                <Link href="/tijarat">Retail & wholesale</Link>
                <Link href="/projects/nutrilife">Wellness</Link>
              </div>
            </div>
            <div>
              <p className="footer-label">{settings.labels?.exploreLabel || 'Quick links'}</p>
              <div className="footer-links">{navigation.map((item: Document) => <Link href={safeHref(item.href, '/')} key={item.id || item.href}>{item.label}</Link>)}</div>
            </div>
            <div className="footer-contact">
              <p className="footer-label">Contact information</p>
              <div><span>Phone</span><a href={`tel:${String(contact.phone || '').replace(/[^\d+]/g, '')}`}>{contact.phone}</a></div>
              <div><span>Email us</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
              <div><span>Visit us</span><p>{contact.address}</p></div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>{settings.footer?.copyright || `© ${new Date().getFullYear()} ${settings.companyName}. All rights reserved.`}</p>
          <div><Link href="/privacy">{settings.labels?.privacyLabel || 'Privacy policy'}</Link><Link href="/contact">Contact</Link><Link href="/sitemap.xml">Sitemap</Link></div>
        </div>
      </div>
    </footer>
  )
}
