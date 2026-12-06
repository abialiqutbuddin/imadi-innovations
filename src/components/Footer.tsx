import Link from 'next/link'
import type { Document } from '@/lib/content'
import { mediaURL, safeHref } from '@/lib/content'

function SocialIcon({ label }: { label: string }) {
  if (label === 'LinkedIn') return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" /><path d="M7.5 10v7M7.5 7v.5M11 17v-7m0 3c0-4 6-4 6 0v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
  if (label === 'WhatsApp') return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L3 21l1.7-5.1A8.5 8.5 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="m8.3 7.5 1.5 2.6-1.1 1.1a8.2 8.2 0 0 0 4.1 4.1l1.1-1.1 2.6 1.5c-.4 1.8-1.9 2-3.3 1.5a11.9 11.9 0 0 1-6.4-6.4c-.5-1.4-.3-2.9 1.5-3.3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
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
          <p>{settings.description}</p>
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
          <div className="footer-secondary">
            <div className="footer-offerings">
              <p className="footer-label">Work with Imadi</p>
              <div>
                <Link href="/services"><span>Custom software</span>Web, mobile &amp; desktop</Link>
                <Link href="/projects"><span>Our work</span>Client software projects</Link>
                <Link href="/products"><span>Our own products</span>Explore our software</Link>
              </div>
            </div>
            <div className="footer-follow">
              <p className="footer-label">Follow us</p>
              <p>Follow our software projects, product updates and notes.</p>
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
      <p className="footer-wordmark" aria-hidden="true">{settings.companyName}</p>
    </footer>
  )
}
