import Image from 'next/image'
import Link from 'next/link'
import { StudioSculpture } from './StudioSculpture'
import { Fragment, Suspense, type CSSProperties } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { mediaAlt, mediaURL, populated, safeHref, type Document } from '@/lib/content'
import { Button, Eyebrow, Heading, Picture, SectionIntro } from './ui'
import { ContactForm } from './ContactForm'
import { ProjectFilter } from './ProjectFilter'
import { Products, StudioHero, Work } from './Studio'
import { urduBlock } from '@/content/tijarat-ur'
import { demoLink } from '@/lib/tijarat-demo'
import { TijaratHero, TijaratFeatures, TijaratQuestions, WhatsAppLink } from './Tijarat'
import { ScreenTour } from './TijaratDemo'
import { TijaratDevices } from './TijaratTrial'
import { TijaratPricing } from './TijaratPricing'
import { Process, Services } from './Explorers'
import { ProductShowcase } from './ProductShowcase'
import type { ContactFormLocator } from '@/lib/contact-form'

type FormOwner = Pick<ContactFormLocator, 'collection' | 'id'>

export function FormattedText({ data }: { data?: Document | null }) {
  if (!data?.root) return null
  return (
    <div className="prose">
      <RichText data={data as any} />
    </div>
  )
}

function select(block: Document, context: Document, key: string, limit = 100) {
  const cap = block.maxItems > 0 ? block.maxItems : block.selectionMode === 'all' ? 1000 : limit
  const items = populated(context[key])
  if (block.selectionMode === 'all') return items.slice(0, cap)
  const selected = populated(block[key])
  if (selected.length) return selected.slice(0, cap)
  if (block.selectionMode === 'selected') return []
  const featured = items.filter((item) => item.featured)
  return (featured.length ? featured : items).slice(0, cap)
}

export function Blocks({
  blocks,
  context,
  formOwner,
}: {
  blocks: Document[]
  context: Document
  formOwner?: FormOwner
}) {
  const serviceBlock = blocks.find((b) => b.blockType === 'services' && b.enabled !== false)
  const hasContact = blocks.some(
    (b) =>
      b.enabled !== false &&
      (b.blockType === 'contact' ||
        (b.blockType === 'sharedSection' &&
          b.section?.layout?.some(
            (s: Document) => s.blockType === 'contact' && s.enabled !== false,
          ))),
  )
  const pageContext =
    context.pageSlug === 'home' && serviceBlock
      ? { ...context, capabilities: select(serviceBlock, context, 'services') }
      : context
  // The business selector shares the gallery's inline preview on Tijarat.
  const business =
    context.pageSlug === 'tijarat'
      ? blocks.find(
          (b) => b.blockType === 'product' && b.anchor === 'business-types' && b.enabled !== false,
        )
      : undefined
  const active = blocks.filter(
    (b) =>
      b.enabled !== false &&
      b !== business &&
      !(hasContact && b.blockType === 'sharedSection' && b.section?.slug === 'call-to-action'),
  )
  const isTijarat = context.pageSlug === 'tijarat' && formOwner?.collection === 'pages'
  // Put the interactive gallery directly after the introduction on the product page.
  if (isTijarat) {
    const gallery = active.findIndex((b) => b.anchor === 'tijarat-screens')
    const hero = active.findIndex((b) => b.blockType === 'hero')
    if (hero >= 0 && gallery > hero + 1) active.splice(hero + 1, 0, ...active.splice(gallery, 1))
  }
  const urdu = context.language === 'ur'
  // Keep pricing reachable even when the editor hides the gallery or FAQs.
  const beforePlans = active.find(
    (block) => block.anchor === 'tijarat-questions' || block.blockType === 'contact',
  )
  const offer = isTijarat && (
    <>
      <TijaratDevices ur={urdu} />
      <section className="studio-section trial-pricing" id="tijarat-pricing">
        <Suspense
          fallback={
            <p className="studio-wrap" role="status">
              {urdu ? 'قیمتیں لوڈ ہو رہی ہیں…' : 'Loading prices…'}
            </p>
          }
        >
          <TijaratPricing ur={urdu} catalogue={context.tijaratPlans} />
        </Suspense>
      </section>
    </>
  )
  const body = (
    <>
      {active.map((block, index) => (
        <Fragment key={block.id || `${block.blockType}-${index}`}>
          {block === beforePlans && offer}
          <Block
            block={block}
            context={pageContext}
            business={block.anchor === 'tijarat-screens' ? business : undefined}
            formOwner={formOwner}
          />
        </Fragment>
      ))}
      {!beforePlans && offer}
    </>
  )
  return isTijarat ? <div className="tijarat">{body}</div> : body
}

function Block({
  block,
  business,
  context,
  formOwner,
}: {
  block: Document
  business?: Document
  context: Document
  formOwner?: FormOwner
}) {
  const settings = context.settings || {}
  const labels = settings.labels || {}
  const retail = context.pageSlug === 'tijarat'
  const ur = retail && context.language === 'ur'
  const b = ur ? urduBlock(block) : block
  const whatsapp = retail ? demoLink(ur ? 'ur' : 'en') : undefined
  if (retail) {
    if (b.blockType === 'hero') return <TijaratHero block={b} ur={ur} />
    if (b.blockType === 'gallery' && b.anchor === 'tijarat-screens')
      return (
        <ScreenTour ur={ur} block={b} business={ur && business ? urduBlock(business) : business} />
      )
    if (b.blockType === 'problems' && b.anchor === 'features') return <TijaratFeatures block={b} />
    if (b.blockType === 'problems' && b.anchor === 'tijarat-questions')
      return <TijaratQuestions block={b} ur={ur} />
  }
  const sectionProps = {
    id: b.anchor || undefined,
    className: `section section--${b.blockType} theme--${b.theme || 'light'}`,
  }
  switch (b.blockType) {
    case 'sharedSection': {
      const shared =
        b.section && typeof b.section === 'object'
          ? b.section
          : populated(context.sharedSections).find((s) => s.id === b.section)
      return shared?.layout ? (
        <Blocks
          blocks={shared.layout.filter((item: Document) => item.blockType !== 'sharedSection')}
          context={context}
          formOwner={{ collection: 'shared-sections', id: shared.id }}
        />
      ) : null
    }
    case 'hero': {
      if (context.pageSlug === 'home' && b.variant === 'brand')
        return (
          <StudioHero block={b} projects={context.projects} services={context.capabilities || []} />
        )
      const brand = b.variant === 'brand'
      const editorial = b.variant === 'editorial'
      const heading = (
        <>
          {!brand && b.eyebrow?.startsWith('Home') ? (
            <p className="breadcrumb">
              <Link href="/">{labels.homeLink || 'Home'}</Link>
              <span aria-hidden="true"> / </span>
              {b.eyebrow.replace(/^Home\s*\/\s*/, '')}
            </p>
          ) : (
            <Eyebrow>{b.eyebrow || b.badge}</Eyebrow>
          )}
          <Heading
            as="h1"
            className="hero-title"
            title={b.title}
            highlight={b.highlight}
            trailingTitle={b.trailingTitle}
          />
        </>
      )
      const details = (
        <>
          {b.description ? <p className="hero-description">{b.description}</p> : null}
          {b.proof?.length ? (
            <ul className="hero-proof">
              {b.proof.map((p: Document) => (
                <li key={p.id || p.text}>{p.text}</li>
              ))}
            </ul>
          ) : null}
          <div className="button-group">
            {b.primaryAction?.label ? (
              <Button href={b.primaryAction.href} variant={editorial ? 'dark' : 'primary'}>
                {b.primaryAction.label}
              </Button>
            ) : null}
            {b.secondaryAction?.label ? (
              <Button
                variant="dark"
                href={b.secondaryAction.href}
                meeting={b.secondaryAction.href === '/contact'}
              >
                {b.secondaryAction.label}
              </Button>
            ) : null}
          </div>
        </>
      )
      return (
        <section
          {...sectionProps}
          className={`${sectionProps.className} hero hero--${b.variant || 'split'}`}
        >
          {brand ? (
            <div className="hero-texture" aria-hidden="true">
              <Image src="/figma/8019-216-imgBg.png" alt="" fill sizes="132vw" loading="eager" />
            </div>
          ) : null}
          <div className="container hero-inner">
            <div className="hero-copy">
              {editorial ? (
                <>
                  <div className="hero-heading">{heading}</div>
                  <div className="hero-details">{details}</div>
                </>
              ) : (
                <>
                  {heading}
                  {details}
                </>
              )}
            </div>
            {(b.variant || 'split') === 'split' && !mediaURL(b.image) && <StudioSculpture />}
            {mediaURL(b.image) || brand ? (
              <Picture
                media={b.image}
                fallback={brand ? '/figma/8019-216-imgLogo.png' : undefined}
                alt={brand ? '' : b.title}
                className={brand ? 'hero-art' : 'hero-image'}
                priority
              />
            ) : null}
          </div>
        </section>
      )
    }
    case 'stats':
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} />
          </div>
          <div className="container statistics">
            {(b.items || []).map((item: Document) => (
              <div key={item.id || item.label}>
                <p className="stat-value">{item.value}</p>
                {b.title || b.highlight ? <h3>{item.label}</h3> : <h2>{item.label}</h2>}
                {item.description ? <p>{item.description}</p> : null}
              </div>
            ))}
          </div>
        </section>
      )
    case 'problems':
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} action={b.primaryAction} actionVariant="dark" />
            <div className="problem-grid">
              {(b.items || []).map((item: Document) => (
                <article className="problem-card" key={item.id || item.title}>
                  <span className="problem-icon">
                    <img src="/figma/8024-252-imgFrame1.svg" alt="" width={48} height={48} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.href ? (
                    <Link className="text-link" href={safeHref(item.href)}>
                      {item.linkLabel || labels.serviceReadMore}
                      <span aria-hidden="true"> ↗</span>
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      )
    case 'services': {
      const services = select(b, context, 'services').map(
        ({ id, title, slug, summary, heroImage }) => ({
          id,
          title,
          slug,
          summary,
          image: mediaURL(heroImage),
        }),
      )
      return <Services block={b} services={services} />
    }
    case 'projects': {
      const projects = select(b, context, 'projects', b.showFilters ? 100 : 3)
      if (!b.showFilters) return <Work block={b} projects={projects} />
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} action={b.primaryAction} />
            <ProjectFilter
              projects={projects}
              allLabel={labels.allFilter}
              emptyLabel={labels.emptyProjects}
            />
          </div>
        </section>
      )
    }
    case 'process': {
      const steps = b.steps || []
      if (b.theme !== 'dark')
        return (
          <section
            {...sectionProps}
            className={`${sectionProps.className} process-section--timeline`}
          >
            <div className="container">
              <SectionIntro {...b} action={b.primaryAction} />
              <div className="journey-grid">
                {steps.map((step: Document, index: number) => (
                  <article key={step.id || step.title}>
                    <span>{step.number || String(index + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )
      return <Process block={b} />
    }
    case 'product': {
      const composition = b.composition === 'dashboard'
      const secondary = b.secondaryImages || []
      return (
        <section {...sectionProps} className={`${sectionProps.className} product-section`}>
          <div className="container">
            <SectionIntro {...b} centered />
            <div className="product-actions">
              {b.primaryAction?.label ? (
                <Button href={b.primaryAction.href}>{b.primaryAction.label}</Button>
              ) : null}
            </div>
            {composition &&
            mediaURL(b.image) &&
            secondary.some((item: Document) => mediaURL(item.image)) ? (
              <ProductShowcase image={b.image} secondaryImages={secondary} name={b.name} />
            ) : (
              <Picture media={b.image} className="product-image" alt={b.name} sizes="90vw" />
            )}
            {(b.imageCaption || b.image?.caption) && !composition ? (
              <p className="image-caption">{b.imageCaption || b.image.caption}</p>
            ) : null}
            {b.features?.length && !composition ? (
              <div className="product-features">
                {b.features.map((f: Document) => (
                  <span key={f.id || f.text}>{f.text}</span>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      )
    }
    case 'testimonials': {
      const testimonials = select(b, context, 'testimonials')
      // The design's sample quotes are not client endorsements. Until approved
      // quotes are selected, use the same card composition for actual work.
      const stories = testimonials.length
        ? []
        : populated(context.projects)
            .filter((p) => mediaURL(p.coverImage))
            .slice(0, 5)
      if (!testimonials.length && !stories.length) return null
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} centered />
          </div>
          <div
            className="testimonial-strip"
            tabIndex={0}
            aria-label={stories.length ? 'Project stories' : b.title}
          >
            {stories.map((project) => (
              <Link
                className="testimonial-card project-story-card"
                key={project.id}
                href={`/projects/${project.slug}`}
              >
                <Picture media={project.coverImage} alt={project.title} />
                <div className="project-story-card__caption">
                  <p>{project.summary}</p>
                  <div>
                    <h3>{project.title}</h3>
                    <span>Explore the project ↗</span>
                  </div>
                </div>
              </Link>
            ))}
            {testimonials.map((t) => (
              <figure
                className={`testimonial-card ${!mediaURL(t.photo) ? 'testimonial-card--text' : ''}`}
                key={t.id}
              >
                <Picture media={t.photo} alt={t.name} />
                <figcaption>
                  <blockquote>“{t.quote}”</blockquote>
                  <div>
                    <p>{t.name}</p>
                    <small>{[t.role, t.company].filter(Boolean).join(', ')}</small>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )
    }
    case 'posts': {
      const posts = select(b, context, 'posts', b.showAll ? 100 : 3)
      if (!posts.length) return null
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} action={b.primaryAction} />
            <div className="post-grid">
              {posts.map((post) => (
                <article className="post-card" key={post.id}>
                  <Link href={`/insights/${post.slug}`} className="post-cover">
                    <Picture media={post.coverImage} alt={post.title} />
                    <span className="post-category">{post.category}</span>
                  </Link>
                  <div className="post-card__body">
                    <Link href={`/insights/${post.slug}`}>
                      <h3>{post.title}</h3>
                    </Link>
                    {context.pageSlug !== 'home' && <p>{post.excerpt}</p>}
                    <div className="post-author">
                      <span className="author-mark" aria-hidden="true">
                        <img src="/figma/footer-mark.svg" alt="" width={40} height={32} />
                      </span>
                      <div>
                        <span>{post.author}</span>
                        <time dateTime={post.publishedAt}>
                          {post.publishedAt
                            ? new Date(post.publishedAt).toLocaleDateString('en-GB', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                timeZone: 'Asia/Karachi',
                              })
                            : ''}
                        </time>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )
    }
    case 'contact': {
      const page = b.variant === 'page'
      const CalloutHeading = page ? 'h2' : 'h3'
      const form = (
        <ContactForm
          ur={ur}
          block={b}
          services={context.services || []}
          form={formOwner && b.id ? { ...formOwner, blockId: String(b.id) } : undefined}
          preview={context.formPreview === true}
        />
      )
      if (retail && whatsapp) {
        return (
          <section id={b.anchor} className="trial-help">
            <div className="studio-wrap">
              <div className="trial-help__intro">
                <h2>{ur ? 'ڈیمو دیکھنا چاہتے ہیں؟' : 'Prefer a guided demo?'}</h2>
                <WhatsAppLink href={whatsapp} ur={ur} />
              </div>
              <div className="trial-help__email">
                <h3 className="trial-help__email-label">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {ur ? 'ای میل سے درخواست کریں' : 'Request by email'}
                </h3>
                {form}
              </div>
            </div>
          </section>
        )
      }
      return (
        <section
          {...sectionProps}
          className={`${sectionProps.className} contact-section--revised ${page ? 'contact-section--page' : ''}`}
        >
          <div className="container contact-grid">
            <div>
              <Eyebrow>{b.eyebrow}</Eyebrow>
              <Heading title={b.title} highlight={b.highlight} as={page ? 'h1' : 'h2'} />
              <p className="contact-description">{b.description}</p>
              <div className="contact-callout">
                <div>
                  <CalloutHeading>{b.cardTitle || settings.footer?.headline}</CalloutHeading>
                  <Button href={b.cardButton?.href || settings.booking?.href || '/contact'}>
                    {b.cardButton?.label || settings.booking?.label || 'Book a call'}
                  </Button>
                </div>
                {mediaURL(b.cardImage) ? (
                  <Picture media={b.cardImage} alt="" className="contact-callout__art" />
                ) : (
                  <img src="/figma/8019-216-imgLogo.png" width={280} height={280} alt="" />
                )}
              </div>
            </div>
            {form}
          </div>
        </section>
      )
    }
    case 'contactChannels':
      return (
        <section {...sectionProps} className={`${sectionProps.className} contact-channels-section`}>
          <div className="container contact-channels">
            <Heading title={b.title} highlight={b.highlight} />
            {b.description ? (
              <p className="contact-channels__description">{b.description}</p>
            ) : null}
            <div className="contact-channels__list">
              {(b.items || []).map((item: Document, index: number) => (
                <div className="contact-channel" key={item.id || `${item.label}-${index}`}>
                  {item.label ? <h3>{item.label}</h3> : null}
                  {item.link?.label ? (
                    <Link href={safeHref(item.link.href)}>
                      <span className="contact-channel__icon" aria-hidden="true">
                        <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
                          {item.link.href?.startsWith('tel:') ? (
                            <path
                              d="m10 5 4 6-3 3a22 22 0 0 0 7 7l3-3 6 4c-1 5-5 6-9 4A30 30 0 0 1 6 14C4 10 5 6 10 5Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinejoin="round"
                            />
                          ) : (
                            <>
                              <rect
                                x="4"
                                y="7"
                                width="24"
                                height="18"
                                rx="3"
                                stroke="currentColor"
                                strokeWidth="2"
                              />
                              <path
                                d="m5 9 11 9L27 9"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinejoin="round"
                              />
                            </>
                          )}
                        </svg>
                      </span>
                      <span>{item.link.label}</span>
                    </Link>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
          {mediaURL(b.image) ? (
            <Picture
              media={b.image}
              alt={mediaAlt(b.image)}
              className="contact-channels__image"
              sizes="100vw"
            />
          ) : null}
        </section>
      )
    case 'faqs': {
      const faqs = select(b, context, 'faqs')
      if (!faqs.length) return null
      return (
        <section {...sectionProps}>
          <div className="container">
            <div className="faq-grid">
              <div className="faq-info">
                <SectionIntro eyebrow={b.eyebrow} title={b.title} highlight={b.highlight} />
                {b.supportTitle && <h3>{b.supportTitle}</h3>}
                {b.supportDescription && <p>{b.supportDescription}</p>}
                <Link
                  className="studio-link"
                  href={safeHref(b.action?.href || b.primaryAction?.href || settings.booking?.href)}
                >
                  {b.action?.label ||
                    b.primaryAction?.label ||
                    settings.booking?.label ||
                    'Let’s talk'}{' '}
                  ↗
                </Link>
              </div>
              <div className="faq-list">
                {faqs.map((faq, i) => (
                  <details
                    key={faq.id}
                    name={`faq-${b.id || faqs.map((item) => item.id).join('-')}`}
                    open={i === 0}
                  >
                    <summary>
                      {faq.question}
                      <span className="faq-plus" aria-hidden="true" />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )
    }
    case 'cta': {
      const consultation = b.variant === 'consultation'
      return (
        <section
          {...sectionProps}
          className={`${sectionProps.className} ${consultation ? 'cta-section--consultation' : ''}`}
        >
          <div className="container">
            <div className={`cta-panel ${consultation ? 'cta-panel--consultation' : ''}`}>
              {mediaURL(b.image) ? (
                <Picture media={b.image} alt="" className="cta-panel__image" sizes="90vw" />
              ) : null}
              <Eyebrow>{b.eyebrow}</Eyebrow>
              <Heading title={b.title} highlight={b.highlight} />
              {b.description ? <p>{b.description}</p> : null}
              <div className="button-group">
                {b.primaryAction?.label ? (
                  <Button href={b.primaryAction.href} meeting={consultation}>
                    {b.primaryAction.label}
                  </Button>
                ) : null}
                {b.secondaryAction?.label ? (
                  <Button href={b.secondaryAction.href} variant="outline">
                    {b.secondaryAction.label}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      )
    }
    case 'richContent':
      return (
        <section {...sectionProps}>
          <div className="container content-narrow">
            <SectionIntro {...b} />
            <FormattedText data={b.content} />
          </div>
        </section>
      )
    case 'splitContent':
      if (b.anchor === 'own-products') return <Products block={b} />
      return (
        <section {...sectionProps}>
          <div
            data-product={context.pageSlug === 'products' ? b.primaryAction?.href : undefined}
            className={`container split-section ${b.imagePosition === 'left' ? 'split-section--reverse' : ''}`}
          >
            <div>
              <Eyebrow>{b.eyebrow}</Eyebrow>
              <Heading title={b.title} highlight={b.highlight} />
              {b.description ? <p>{b.description}</p> : null}
              <FormattedText data={b.content} />
              {b.items?.length ? (
                <ul className="benefit-list">
                  {b.items.map((item: Document) => (
                    <li key={item.id || item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              {b.primaryAction?.label ? (
                <Button href={b.primaryAction.href} variant="dark">
                  {b.primaryAction.label}
                </Button>
              ) : null}
            </div>
            <Picture
              media={b.image}
              alt={b.title}
              priority={context.pageSlug === 'products' && b.primaryAction?.href === '/tijarat'}
            />
          </div>
        </section>
      )
    case 'gallery': {
      const isPortrait = (item: Document) =>
        item.image &&
        typeof item.image === 'object' &&
        item.image.width > 0 &&
        item.image.height > item.image.width
      const hasPortraits = (b.images || []).some(isPortrait)
      const collection = (b.images || []).length >= 3
      return (
        <section {...sectionProps}>
          <div className="container">
            <SectionIntro {...b} />
            {collection ? (
              <p className="gallery-help">Select a screenshot to open the full image.</p>
            ) : null}
            <div
              className={`image-gallery ${hasPortraits ? 'image-gallery--screens' : ''} ${collection ? 'image-gallery--collection' : ''}`}
            >
              {(b.images || []).map((item: Document) => (
                <figure
                  key={item.id || mediaURL(item.image)}
                  className={
                    isPortrait(item) ? 'gallery-item--portrait' : 'gallery-item--landscape'
                  }
                  style={
                    item.image?.width > 0 && item.image?.height > 0
                      ? ({
                          '--screen-ratio': `${item.image.width} / ${item.image.height}`,
                        } as CSSProperties)
                      : undefined
                  }
                >
                  <a
                    className="gallery-open"
                    href={mediaURL(item.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open screenshot: ${item.caption || mediaAlt(item.image, 'Application screen')} (new tab)`}
                  >
                    <Picture
                      media={item.image}
                      alt={item.caption}
                      sizes={collection ? '(max-width: 760px) 90vw, 45vw' : '90vw'}
                    />
                  </a>
                  {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )
    }
    default:
      return null
  }
}
