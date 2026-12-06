import assert from 'node:assert/strict'
import test from 'node:test'
import {
  breadcrumbSchema,
  documentMetadata,
  organizationSchema,
  serializeStructuredData,
} from '../src/lib/seo'

const settings = {
  companyName: 'Imadi Innovations',
  description: 'Custom software and our own products.',
}

test('every public document has sharing images and matching Open Graph/Twitter metadata', () => {
  const metadata = documentMetadata('pages', { title: 'Home', slug: 'home' }, settings)
  assert.equal(metadata.alternates?.canonical, '/')
  assert.deepEqual(metadata.openGraph?.images, [
    { url: '/share-image', alt: 'Home — Imadi Innovations' },
  ])
  assert.deepEqual(metadata.twitter?.images, metadata.openGraph?.images)
  assert.equal(metadata.description, settings.description)
})

test('editorial SEO and no-index choices survive the shared defaults', () => {
  const metadata = documentMetadata(
    'projects',
    {
      title: 'Project',
      slug: 'example',
      summary: 'Summary',
      coverImage: { url: '/api/media/file/cover.webp' },
      seo: {
        title: 'Edited title',
        description: 'Edited description',
        image: { url: '/api/media/file/share.webp', alt: 'Approved image' },
        noIndex: true,
      },
    },
    settings,
  )
  assert.deepEqual(metadata.title, { absolute: 'Edited title' })
  assert.equal(metadata.description, 'Edited description')
  assert.deepEqual(metadata.robots, { index: false, follow: true })
  assert.deepEqual(metadata.openGraph?.images, [
    { url: '/api/media/file/share.webp', alt: 'Approved image' },
  ])
  assert.equal(metadata.alternates?.canonical, '/projects/example')
})

test('CMS structured data cannot close its script element', () => {
  const name = '</script><script>alert(1)</script>'
  const serialized = serializeStructuredData({ name })
  assert.ok(!serialized.includes('<'))
  assert.equal(JSON.parse(serialized).name, name)
})

test('organization and breadcrumbs use the configured website origin without inventing ratings', () => {
  const schema = organizationSchema({
    ...settings,
    contact: { email: 'hello@example.test' },
    socials: [
      { url: 'javascript:alert(1)' },
      { url: 'https://www.linkedin.com/company/imadi-innovations' },
    ],
  })
  const organization = schema['@graph'][0]
  assert.ok('sameAs' in organization)
  assert.deepEqual(organization.sameAs, ['https://www.linkedin.com/company/imadi-innovations'])
  assert.ok(!('aggregateRating' in schema['@graph'][0]))
  const breadcrumb = breadcrumbSchema('posts', { title: 'Article', slug: 'article' })
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item.name),
    ['Home', 'Insights', 'Article'],
  )
  assert.ok(breadcrumb.itemListElement[2].item.endsWith('/insights/article'))
})
