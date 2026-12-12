import Link from 'next/link'
import type { CSSProperties } from 'react'
import { notFound } from 'next/navigation'
import { getDocument, getSiteContext } from '@/lib/cms'
import { Blocks, FormattedText } from '@/components/Blocks'
import { Heading, Picture } from '@/components/ui'
import { pageMetadata } from '@/components/PageView'
import { mediaURL, safeHref, type Document } from '@/lib/content'
import { DocumentStructuredData } from '@/components/StructuredData'
type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  return pageMetadata('projects', (await params).slug)
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const [project, context] = await Promise.all([getDocument('projects', slug), getSiteContext()])
  if (!project) notFound()
  const labels = context.settings.labels || {}
  const cover = project.coverImage as Document | undefined
  const coverRatio = cover && cover.width > 0 && cover.height > 0 ? cover.width / cover.height : 1.6
  const testimonial =
    project.testimonial &&
    typeof project.testimonial === 'object' &&
    project.testimonial._status === 'published' &&
    project.testimonial.quote &&
    project.testimonial.name
      ? project.testimonial
      : null
  const workflow = (project.sections || []).filter((section: Document) => section.blockType === 'process')
  const story = (project.sections || []).filter((section: Document) => section.blockType === 'richContent')
  const ending = (project.sections || []).filter((section: Document) => !['process', 'richContent'].includes(section.blockType))
  const overview = project.content?.root?.children || []
  const richText = (children: Document[]) => ({ ...project.content, root: { ...project.content?.root, children } })
  const firstImage = project.gallery?.find((item: Document) =>
    mediaURL(item.image) && mediaURL(item.image) !== mediaURL(project.coverImage) && item.image.width >= item.image.height
  )?.image
  return (
    <>
      <DocumentStructuredData collection="projects" document={project} />
      <section className="section case-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">{labels.homeBreadcrumb || 'Home'}</Link>
            <span> / </span>
            <Link href="/projects">{labels.projectsLink || 'Projects'}</Link>
          </p>
          <Heading title={project.title} as="h1" />
          <p className="case-description">{project.summary}</p>
          {mediaURL(project.coverImage) ? (
            <div className="case-cover-stage" style={{ '--case-cover-ratio': coverRatio } as CSSProperties}>
              <a
                href={mediaURL(project.coverImage)}
                target="_blank"
                rel="noopener noreferrer"
                className="case-cover-link"
                aria-label={`Open ${project.title} screenshot (new tab)`}
              >
                <Picture
                  media={project.coverImage}
                  alt={project.title}
                  className="case-cover"
                  priority
                  sizes="(max-width: 760px) 80vw, 65vw"
                />
              </a>
            </div>
          ) : null}
        </div>
      </section>
      <div className="container case-facts">
        {project.client ? (
          <div>
            <span>{labels.clientLabel || 'Client'}</span>
            <p>{project.client}</p>
          </div>
        ) : null}
        {project.industry ? (
          <div>
            <span>{labels.industryLabel || 'Industry'}</span>
            <p>{project.industry}</p>
          </div>
        ) : null}
        {project.services?.length ? (
          <div>
            <span>{labels.servicesLabel || 'Services'}</span>
            <p>
              {project.services
                .map((s: Document) => s.title)
                .filter(Boolean)
                .join(', ')}
            </p>
          </div>
        ) : null}
        {project.year ? (
          <div>
            <span>{labels.yearLabel || 'Year'}</span>
            <p>{project.year}</p>
          </div>
        ) : null}
      </div>
      <div className="case-body">
        <section className="case-overview">
          <div className="case-overview__copy">
            <p className="overline">About the project</p>
            <h2>{workflow[0]?.title || project.title}</h2>
            <FormattedText data={richText(overview.slice(0, 1))} />
          </div>
          <Picture media={firstImage} alt={project.title} className="case-overview__image" sizes="(max-width:760px) 90vw, 46vw" />
        </section>
        {overview.length > 1 ? (
          <details className="case-context">
            <summary>More about {project.title}</summary>
            <FormattedText data={richText(overview.slice(1))} />
          </details>
        ) : null}
        {project.challenge || project.solution ? (
          <section className="case-challenges-section">
            <h2 className="case-section-title">Challenges and solutions</h2>
            <div className="case-challenges">
              {project.challenge ? <article><h3>{labels.challengeHeading || 'The challenge'}</h3><p>{project.challenge}</p></article> : null}
              {project.solution ? <article><h3>{labels.solutionHeading || 'Our approach'}</h3><p>{project.solution}</p></article> : null}
            </div>
          </section>
        ) : null}
        {story.map((section: Document) => (
          <section className="case-story" key={section.id || section.title}>
            <h2 className="case-section-title">{section.title}</h2>
            <FormattedText data={section.content} />
          </section>
        ))}
        {project.gallery?.length ? (
          <div className="case-screens">
            <Blocks blocks={[{ blockType: 'gallery', title: 'Inside the application', images: project.gallery }]} context={context} />
          </div>
        ) : null}
        {workflow.length ? <div className="case-journey"><Blocks blocks={workflow} context={context} /></div> : null}
        {project.results?.length ? (
          <section className="case-results">
            <h2 className="case-section-title">{labels.resultsHeading || 'The outcome'}</h2>
            <div className="case-results__grid">
              {project.results.map((result: Document) => (
                <article key={result.id || result.label}>
                  <h3>{result.value}</h3><p className="case-results__label">{result.label}</p>
                  {result.description ? <p>{result.description}</p> : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
      {testimonial ? (
        <Blocks
          blocks={[
            {
              blockType: 'testimonials',
              title: project.client || testimonial.company || testimonial.name,
              eyebrow: labels.clientLabel || 'Client',
              selectionMode: 'selected',
              maxItems: 1,
              testimonials: [testimonial],
            },
          ]}
          context={context}
        />
      ) : null}
      <div className="container back-link">
        <Link href="/projects">← {labels.backToProjects || 'Back to projects'}</Link>
        {project.projectURL ? (
          <a href={safeHref(project.projectURL)} target="_blank" rel="noopener noreferrer">
            {labels.visitProject || 'Visit project'} ↗
          </a>
        ) : null}
      </div>
      <Blocks blocks={ending} context={context} formOwner={{ collection: 'projects', id: project.id }} />
    </>
  )
}
