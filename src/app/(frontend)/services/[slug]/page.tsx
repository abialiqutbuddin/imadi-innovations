import { notFound } from 'next/navigation'
import { getDocument, getSiteContext } from '@/lib/cms'
import { Blocks, FormattedText } from '@/components/Blocks'
import { Heading } from '@/components/ui'
import { pageMetadata } from '@/components/PageView'
import { populated, type Document } from '@/lib/content'
import { DocumentStructuredData } from '@/components/StructuredData'
type Props = { params: Promise<{ slug: string }> }
export async function generateMetadata({ params }: Props) {
  return pageMetadata('services', (await params).slug)
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const [service, context] = await Promise.all([getDocument('services', slug), getSiteContext()])
  if (!service) notFound()
  const relatedProjects = context.projects.filter(
    (project: Document) =>
      Array.isArray(project.services) &&
      project.services.some(
        (related: Document | string | number) =>
          String(related && typeof related === 'object' ? related.id : related) ===
          String(service.id),
      ),
  )
  const serviceContext = { ...context, projects: relatedProjects }

  // Automatic project sections use this service's related projects. Explicit
  // editorial selections remain intact, including selections in shared sections.
  const visibleSections = (sections: Document[]): Document[] =>
    sections.flatMap((section) => {
      if (section.blockType === 'projects') {
        const selected = populated(section.projects)
        const available =
          section.selectionMode === 'all'
            ? relatedProjects
            : selected.length
              ? selected
              : section.selectionMode === 'selected'
                ? []
                : relatedProjects
        return available.length ? [section] : []
      }
      if (section.blockType === 'sharedSection') {
        const shared =
          section.section && typeof section.section === 'object'
            ? section.section
            : context.sharedSections.find(
                (item: Document) => String(item.id) === String(section.section),
              )
        return shared
          ? [{ ...section, section: { ...shared, layout: visibleSections(shared.layout || []) } }]
          : []
      }
      return [section]
    })
  const blocks = [
    {
      blockType: 'hero',
      variant: 'split',
      eyebrow: service.eyebrow || `Home / ${service.title}`,
      title: service.title,
      highlight: service.highlight,
      description: service.summary,
      image: service.heroImage,

      primaryAction: {
        label: context.settings.booking?.label,
        href: context.settings.booking?.href,
      },
    },
  ]
  return (
    <div className="service-page">
      <DocumentStructuredData collection="services" document={service} />
      <Blocks blocks={blocks} context={serviceContext} formOwner={{ collection: 'services', id: service.id }} />
      {!service.benefits?.length && service.content ? (
        <section className="section">
          <div className="container content-narrow"><FormattedText data={service.content} /></div>
        </section>
      ) : null}
      {service.benefits?.length ? (
        <section className="section service-benefits">
          <div className="container">
            <Heading title="What we build" />
            <div className="service-highlights">
              {service.benefits.slice(0, 3).map((item: Document) => (
                <article key={item.id || item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            {service.content || service.benefits.length > 3 ? (
              <details className="service-more">
                <summary>More about {service.title}</summary>
                {service.benefits.slice(3).map((item: Document) => (
                  <p key={item.id || item.title}><strong>{item.title}.</strong> {item.description}</p>
                ))}
                <FormattedText data={service.content} />
              </details>
            ) : null}
          </div>
        </section>
      ) : null}
      <Blocks blocks={visibleSections(service.sections || [])} context={serviceContext} formOwner={{ collection: 'services', id: service.id }} />
    </div>
  )
}
