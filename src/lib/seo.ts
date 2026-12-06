import type { Metadata } from 'next'
import { mediaAlt, mediaURL, type Document } from './content'

export const defaultSharingImage = '/share-image'

export function siteOrigin() {
  return new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'https://imadi-innovations.com').origin
}

export function documentPath(collection: string, slug: string) {
  if (collection === 'pages') return slug === 'home' ? '/' : `/${slug}`
  return `/${collection === 'posts' ? 'insights' : collection}/${slug}`
}

export function documentMetadata(
  collection: string,
  document: Document,
  settings: Document,
): Metadata {
  const companyName = settings.companyName || 'Imadi Innovations'
  const title = document.seo?.title || `${document.title} | ${companyName}`
  const description =
    document.seo?.description ||
    document.description ||
    document.summary ||
    document.excerpt ||
    settings.description
  const path = documentPath(collection, document.slug)
  const media = document.seo?.image || document.coverImage || document.heroImage
  const image = {
    url: mediaURL(media) || defaultSharingImage,
    alt: mediaAlt(media, `${document.title} — ${companyName}`),
  }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: document.seo?.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: companyName,
      locale: 'en_PK',
      type: collection === 'posts' ? 'article' : 'website',
      images: [image],
      ...(collection === 'posts'
        ? {
            publishedTime: document.publishedAt,
            modifiedTime: document.updatedAt,
            authors: [document.author || companyName],
          }
        : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

/** Escape CMS text before embedding it in a script element. */
export function serializeStructuredData(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function organizationSchema(settings: Document) {
  const origin = siteOrigin()
  const name = settings.companyName || 'Imadi Innovations'
  const socials = (settings.socials || []).flatMap((item: Document) => {
    try {
      const url = new URL(item.url)
      return url.protocol === 'https:' || url.protocol === 'http:' ? [url.href] : []
    } catch {
      return []
    }
  })
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name,
        url: origin,
        description: settings.description,
        logo: new URL('/icon.svg', origin).href,
        email: settings.contact?.email,
        telephone: settings.contact?.phone,
        ...(settings.contact?.address ? { address: settings.contact.address } : {}),
        ...(socials.length ? { sameAs: socials } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name,
        url: origin,
        publisher: { '@id': `${origin}/#organization` },
        inLanguage: 'en',
      },
    ],
  }
}

export function breadcrumbSchema(collection: string, document: Document) {
  const origin = siteOrigin()
  const group = { services: 'Services', projects: 'Projects', posts: 'Insights' }[collection]
  const path = documentPath(collection, document.slug)
  const items = [{ name: 'Home', item: `${origin}/` }]
  if (group)
    items.push({
      name: group,
      item: `${origin}/${collection === 'posts' ? 'insights' : collection}`,
    })
  if (document.slug !== 'home') items.push({ name: document.title, item: `${origin}${path}` })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      ...item,
    })),
  }
}
