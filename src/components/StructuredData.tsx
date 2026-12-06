import { breadcrumbSchema, serializeStructuredData } from '@/lib/seo'
import type { Document } from '@/lib/content'

export function StructuredData({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }}
    />
  )
}

export function DocumentStructuredData({
  collection,
  document,
}: {
  collection: string
  document: Document
}) {
  return <StructuredData data={breadcrumbSchema(collection, document)} />
}
