import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveContactFields, validateContactValues } from '../src/lib/contact-form'
import { urduBlock } from '../src/content/tijarat-ur'
import { portfolioMedia } from '../src/content/portfolio-media'
import { designRefresh } from '../src/content/design-refresh'
import { demoLink, demoMessage, urduDemoMessage } from '../src/lib/tijarat-demo'
import type { Document } from '../src/lib/content'

test('both languages route Tijarat demos to the dedicated WhatsApp line', () => {
  for (const language of ['en', 'ur'] as const) {
    const url = new URL(demoLink(language))
    assert.equal(url.origin + url.pathname, 'https://wa.me/923089339150')
    assert.deepEqual(url.searchParams.getAll('text'), [
      language === 'ur' ? urduDemoMessage : demoMessage,
    ])
  }
})

test('design refresh leaves the demo form and gallery relationships intact and adds FAQs once', () => {
  const fields = [{ key: 'company', required: true }]
  const layout = [
    { blockType: 'hero' },
    { blockType: 'product', name: 'Tijarat', logo: 99 },
    { blockType: 'problems', items: [] },
    {
      blockType: 'gallery',
      anchor: 'tijarat-screens',
      images: [{ id: 12, image: 44, caption: 'Stock.' }],
    },
    { blockType: 'contact', id: 'original', anchor: 'tijarat-demo', fields },
  ]
  const apply = (blocks: Document[]) =>
    designRefresh(
      'pages',
      { slug: 'tijarat', layout: blocks },
      { 'shared-sections': [] },
      new Map(),
    ).layout as Document[]
  const result = apply(layout)
  assert.deepEqual(apply(result), result)
  assert.equal(result.filter((b) => b.anchor === 'tijarat-questions').length, 1)
  const form = result.find((b) => b.anchor === 'tijarat-demo')!
  assert.equal(form.id, 'original')
  assert.deepEqual(form.fields, fields)
  assert.deepEqual(result.find((b) => b.anchor === 'tijarat-screens')?.images, layout[3].images)
})

test('home places work first, preserves selected records, and keeps the shared form after FAQs', () => {
  const records = {
    'shared-sections': [
      { id: 7, slug: 'contact' },
      { id: 8, slug: 'faqs' },
      { id: 9, slug: 'call-to-action' },
    ],
  }
  const layout = [
    { blockType: 'hero' },
    { blockType: 'stats' },
    { blockType: 'services' },
    { blockType: 'projects', projects: [4, 9, 3] },
    ...[7, 8, 9].map((section) => ({ blockType: 'sharedSection', section })),
  ]
  const result = designRefresh('pages', { slug: 'home', layout }, records, new Map())
    .layout as Document[]
  const active = result.filter((b) => b.enabled !== false)
  assert.deepEqual(
    active.map((b) => b.section || b.blockType),
    ['hero', 'projects', 'services', 8, 7],
  )
  assert.deepEqual(active[1].projects, [4, 9, 3])
  assert.deepEqual(designRefresh('pages', { slug: 'privacy', layout }, records, new Map()), {})
})

test('both Tijarat pages keep one form, localize WhatsApp and share all nine tour images', () => {
  const media = new Map(
    portfolioMedia
      .filter((item) => item.project === 'tijarat')
      .map((item, i) => [item.filename, i + 1]),
  )
  const original = ['invoices', 'inventory', 'orders', 'purchases'].map((key) => ({
    image: media.get('tijarat-' + key + '.webp'),
  }))
  const formFields = ['name', 'company', 'email', 'service', 'budget', 'message'].map((key) => ({
    key,
    label: key,
    required: true,
    type: key === 'email' ? 'email' : 'text',
    enabled: true,
  }))
  const refresh = (layout: Document[]) =>
    designRefresh('pages', { slug: 'tijarat', layout }, { 'shared-sections': [] }, media)
      .layout as Document[]
  const result = refresh([
    { blockType: 'hero' },
    { blockType: 'product', anchor: 'sample-sale' },
    { blockType: 'gallery', anchor: 'tijarat-screens', images: original },
    { blockType: 'contact', anchor: 'tijarat-demo', id: 'demo', formMode: 'custom', formFields },
  ])
  assert.deepEqual(refresh(result), result)
  for (const page of [result, result.map(urduBlock)]) {
    assert.equal(page[0].secondaryAction.href, '#tijarat-screens')
    assert.equal(page[1].anchor, 'business-types')
    assert.equal(new Set(page[2].images.map((i: Document) => i.image)).size, 9)
    const form = page.find((b) => b.id === 'demo')!
    const fields = resolveContactFields(form)
    assert.deepEqual(
      fields.map((f) => f.key),
      ['name', 'email', 'message'],
    )
    assert.deepEqual(
      fields.filter((f) => f.required).map((f) => f.key),
      ['name', 'email'],
    )
    assert.ok(
      validateContactValues(fields, { name: 'مثال', email: 'test@example.com', message: '' }).data,
    )
  }
  const translated = resolveContactFields(urduBlock(result.find((b) => b.id === 'demo')!))
  assert.match(validateContactValues(translated, {}).errors!.email, /ای میل/)
  const link = demoLink('ur')
  assert.match(new URL(link!).searchParams.get('text')!, /ڈیمو/)
})
