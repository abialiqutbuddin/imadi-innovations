import Link from 'next/link'
import { mediaURL, populated, safeHref, type Document } from '@/lib/content'
import { Picture } from './ui'

export function ArrowLink({ action, solid = false }: { action?: Document; solid?: boolean }) {
  if (!action?.label) return null
  const href = safeHref(action.href)
  const className = solid ? 'studio-link solid' : 'studio-link'
  // Native anchors keep campaign parameters and avoid a route reload.
  if (href.startsWith('#'))
    return (
      <a className={className} href={href}>
        {action.label}
        <span aria-hidden>↓</span>
      </a>
    )
  return (
    <Link className={className} href={href}>
      {action.label}
      <span aria-hidden>↗</span>
    </Link>
  )
}
export function SectionTitle({ block }: { block: Document }) {
  return (
    <div className="studio-heading">
      <div>
        {block.eyebrow && <p className="overline">{block.eyebrow}</p>}
        <h2>
          {block.title} {block.highlight}
        </h2>
        {block.description && <p>{block.description}</p>}
      </div>
      <ArrowLink action={block.primaryAction} />
    </div>
  )
}
const paths: Record<string, string> = {
  'mobile-applications': 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 18h4',
  'custom-web-software': 'M2 4h20v16H2ZM2 9h20M5 6.5h.1M8 6.5h.1m-1 8h5',
  'desktop-systems': 'M2 3h20v14H2ZM12 17v4M7 21h10M2 13h20',
  'saas-products': 'M2 7l10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
  'ai-integrations':
    'M10 3Q10 12 1 12Q10 12 10 21Q10 12 19 12Q10 12 10 3ZM19 2v6m-3-3h6m-3 12v5m-2.5-2.5h5',
}
export function LineIcon({ name }: { name: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name] || paths['custom-web-software']} />
    </svg>
  )
}

export function StudioHero({
  block: b,
  projects,
  services,
}: {
  block: Document
  projects: Document[]
  services: Document[]
}) {
  const heroURL = mediaURL(b.image)
  const featured = heroURL
    ? projects.find((p) => p.gallery?.some((s: Document) => mediaURL(s.image) === heroURL))
    : undefined
  const phone = populated(featured?.gallery).find((s) => s.image?.height > s.image?.width)
  const screens = (
    <>
      <Picture
        media={b.image}
        className="studio-desktop"
        alt={b.badge}
        priority
        sizes="(max-width: 850px) 86vw, 46vw"
      />
      {phone && (
        <Picture
          media={phone.image}
          className="studio-phone"
          priority
          sizes="(max-width: 850px) 24vw, 12vw"
        />
      )}
      {featured && (
        <span className="studio-caption">
          {featured.title} <span aria-hidden>↗</span>
        </span>
      )}
    </>
  )
  return (
    <>
      <section className="studio-hero" id={b.anchor || undefined}>
        <svg className="studio-lines" viewBox="0 0 1100 620" preserveAspectRatio="none" aria-hidden>
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${650 + i * 3} C 310 ${620 - i * 6} 325 ${285 + i * 9} 515 ${318 + i * 7} S 820 ${160 + i * 9} 1120 ${-100 + i * 8}`}
            />
          ))}
        </svg>
        <div className="studio-wrap studio-intro">
          <div className="studio-copy">
            <p className="overline">{b.eyebrow}</p>
            <h1>
              {b.title} <span>{b.highlight}</span>
              {b.trailingTitle}
            </h1>
            <p>{b.description}</p>
            <div className="studio-actions">
              <ArrowLink action={b.primaryAction} solid />
              <ArrowLink action={b.secondaryAction} />
            </div>
          </div>
          {featured ? (
            <Link
              href={'/projects/' + featured.slug}
              className="studio-devices"
              aria-label={'Explore ' + featured.title}
            >
              {screens}
            </Link>
          ) : (
            <div className="studio-devices">{screens}</div>
          )}
        </div>
      </section>
      {services.length > 0 && (
        <nav className="studio-tools" aria-label="Development services">
          <div className="studio-wrap">
            {services.map((s) => (
              <Link key={s.id} href={'/services/' + s.slug}>
                <LineIcon name={s.slug} />
                {s.title}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  )
}

export function Work({ block, projects }: { block: Document; projects: Document[] }) {
  if (!projects.length) return null
  return (
    <section id={block.anchor || undefined} className="studio-section studio-work">
      <div className="studio-wrap">
        <SectionTitle block={block} />
        <div className="work-grid">
          {projects.map((project) => {
            const next = populated(project.gallery).find(
              (row) =>
                mediaURL(row.image) !== mediaURL(project.coverImage) &&
                row.image?.width > row.image?.height,
            )
            return (
              <Link
                className="work-item reveal"
                key={project.id}
                href={'/projects/' + project.slug}
              >
                <div className="work-art">
                  <Picture
                    media={project.coverImage}
                    fallback={project.fallbackImage}
                    alt={project.title}
                    sizes="(max-width: 760px) 90vw, 32vw"
                  />
                  {next && (
                    <Picture
                      className="work-alternate"
                      media={next.image}
                      sizes="(max-width: 760px) 90vw, 32vw"
                    />
                  )}
                </div>
                <div className="work-title">
                  <div>
                    <small>{project.industry}</small>
                    <h3>{project.title}</h3>
                  </div>
                  <span aria-hidden>↗</span>
                </div>
                <p>{project.summary?.split(/(?<=\.)\s/).at(-1)}</p>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Products({ block: b }: { block: Document }) {
  return (
    <section id={b.anchor} className="studio-section studio-products">
      <div className="studio-wrap">
        <SectionTitle block={b} />
        <div className="product-pair">
          {populated(b.items).map((item) => {
            const retail = item.title === 'Tijarat'
            const href = retail
              ? '/tijarat'
              : item.title === 'HR Portal'
                ? '/hr-portal'
                : '/products'
            return (
              <Link
                href={href}
                key={item.id || item.title}
                className={'studio-product reveal' + (retail ? ' retail' : '')}
              >
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>Explore {item.title} ↗</span>
                </div>
                <Picture
                  media={retail ? b.image : '/company/projects/hr-portal-dashboard-20261209.webp'}
                  alt={item.title + ' workspace'}
                />
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
