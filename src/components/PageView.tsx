import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getDocument, getSettings, getSiteContext } from '@/lib/cms'
import { type Document } from '@/lib/content'
import { documentMetadata } from '@/lib/seo'
import { Blocks } from './Blocks'
import { PreviewPage } from './Preview'
import { DocumentStructuredData } from './StructuredData'
import { getTijaratPlans } from '@/lib/tijarat-pricing'

export async function pageMetadata(collection: string, slug: string): Promise<Metadata> {
  const [document, settings] = await Promise.all([getDocument(collection, slug), getSettings()])
  if (!document) return {}
  return documentMetadata(collection, document, settings)
}

export async function PageView({
  slug,
  language = 'en',
}: {
  slug: string
  language?: 'en' | 'ur'
}) {
  const [page, context, draft] = await Promise.all([
    getDocument('pages', slug),
    slug === 'tijarat'
      ? getSettings().then((settings) => ({ settings, tijaratPlans: getTijaratPlans() }))
      : getSiteContext(),
    draftMode(),
  ])
  if (!page) notFound()
  return draft.isEnabled ? (
    <PreviewPage page={page} context={{ ...context, language, formPreview: true }} />
  ) : (
    <>
      <DocumentStructuredData
        collection="pages"
        document={language === 'ur' ? { ...page, slug: 'ur/tijarat', title: 'تجارت' } : page}
      />
      <Blocks
        blocks={page.layout || []}
        context={{ ...context, pageSlug: slug, language }}
        formOwner={{ collection: 'pages', id: page.id }}
      />
    </>
  )
}

export function reusableEnding(home: Document | null): Document[] {
  return (home?.layout || []).filter((b: Document) =>
    ['sharedSection', 'contact', 'faqs', 'cta'].includes(b.blockType),
  )
}
