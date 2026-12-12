import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { tijaratPaths } from '@/lib/tijarat-demo'
import { siteOrigin } from '@/lib/seo'
export const dynamic = 'force-dynamic'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  const origin = siteOrigin()
  const groups = await Promise.all(
    ['pages', 'services', 'projects', 'posts'].map(async (collection) => {
      const { docs } = await payload.find({
        collection: collection as any,
        limit: 1000,
        depth: 0,
        where: { 'seo.noIndex': { not_equals: true } },
        overrideAccess: false,
        draft: false,
      })
      return docs.map((doc: any) => ({
        url: `${origin}${collection === 'pages' ? (doc.slug === 'home' ? '' : `/${doc.slug}`) : `/${collection === 'posts' ? 'insights' : collection}/${doc.slug}`}`,
        lastModified: doc.updatedAt,
      }))
    }),
  )
  return groups
    .flat()
    .flatMap((entry) =>
      entry.url === origin + tijaratPaths.en
        ? Object.values(tijaratPaths).map((path) => ({
            ...entry,
            url: origin + path,
            alternates: {
              languages: { 'en-PK': origin + tijaratPaths.en, 'ur-PK': origin + tijaratPaths.ur },
            },
          }))
        : [entry],
    )
}
