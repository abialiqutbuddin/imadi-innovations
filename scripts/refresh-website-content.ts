/**
 * Review: npm run content:refresh
 * Apply to the local preview: npm run content:refresh -- --apply
 * Production: --release generates a plan; --release --apply-reviewed <sha256>
 * publishes only that exact reviewed plan on the dedicated Imadi production host.
 * Use --design=site and --design=tijarat as separate scoped layout refreshes.
 * Add --only-hr-portal to limit publication to the existing HR product surfaces.
 */
import path from 'node:path'
import { designRefresh } from '../src/content/design-refresh'
import { mkdir, writeFile, access, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import nextEnv from '@next/env'
import { createLocalReq, getPayload, type CollectionSlug } from 'payload'
import { assertApprovedContentPlan, assertContentReleaseTarget, contentReleaseDigest } from '../src/lib/content-release'
import { faqs, postSeeds } from '../src/content/company'
import {
  hrPortalProject,
  productPages,
  refreshDocument,
  refreshSettings,
  type RefreshAssets,
} from '../src/content/website-refresh'
import {
  legacyPortfolioFiles,
  portfolioMedia,
  projectPortfolioMedia,
} from '../src/content/portfolio-media'
import { projectStoryFields } from '../src/content/project-case-studies'

nextEnv.loadEnvConfig(process.cwd())
const release = process.argv.includes('--release')
const hrPortalOnly = process.argv.includes('--only-hr-portal')
const design = process.argv.find(arg => arg.startsWith('--design='))?.slice(9)
if (design !== undefined && (!['site', 'tijarat'].includes(design) || hrPortalOnly))
  throw new Error('Choose one design pass, --design=site or --design=tijarat.')
const scope = design ? 'design-' + design : hrPortalOnly ? 'hr-portal' : 'website'
const reviewedIndex = process.argv.indexOf('--apply-reviewed')
const approvedDigest = reviewedIndex >= 0 ? process.argv[reviewedIndex + 1] || '' : ''
const apply = process.argv.includes('--apply') || reviewedIndex >= 0
const databaseHost = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL).hostname : null
if (release) {
  assertContentReleaseTarget(process.env)
  if (apply && !/^[a-f0-9]{64}$/.test(approvedDigest))
    throw new Error('Production publication requires --apply-reviewed <reviewed plan sha256>.')
} else if (reviewedIndex >= 0 || (apply && (
  process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, '') === 'https://imadi-innovations.com' ||
  (databaseHost && !['localhost', '127.0.0.1', '[::1]'].includes(databaseHost))
))) {
  throw new Error(
    'This content-review command applies only to a local database. Production content publication is a separate release action.',
  )
}
// A read-only plan must not trigger automatic schema synchronization.
if (!apply && databaseHost)
  Object.assign(process.env, { NODE_ENV: 'production', PAYLOAD_DB_PUSH: 'false' })
const { default: config } = await import('../src/payload.config')
const payload = await getPayload({ config })
type Data = Record<string, any>
type Change = {
  collection: CollectionSlug
  key: string
  id?: number | string
  before?: Data
  data: Data
}

/** Compare only proposed fields; Payload adds defaults to persisted nested blocks. */
function equal(current: any, proposed: any): boolean {
  if (proposed == null || proposed === '') return current == null || current === ''
  if (Array.isArray(proposed))
    return (
      (Array.isArray(current) || current == null) &&
      (current || []).length === proposed.length &&
      proposed.every((item, index) => equal(current[index], item))
    )
  if (typeof proposed === 'object')
    return Object.entries(proposed).every(
      ([key, item]) =>
        ['id', 'createdAt', 'updatedAt', '_status', 'blockName'].includes(key) ||
        equal(current?.[key], item),
    )
  return current === proposed
}

try {
  const groups = await Promise.all(
    ['pages', 'services', 'projects', 'shared-sections', 'faqs', 'media', 'posts'].map(
      async (collection) => {
        const result = await payload.find({
          collection: collection as CollectionSlug,
          limit: 1000,
          depth: 0,
          draft: true,
          overrideAccess: true,
        })
        return [collection, result.docs] as const
      },
    ),
  )
  const records = Object.fromEntries(groups) as Record<string, Data[]>
  const settings = (await payload.findGlobal({
    slug: 'site-settings',
    depth: 0,
    draft: true,
    overrideAccess: true,
  })) as Data
  const uploads: Data[] = []
  const media = new Map(records.media.map((item) => [item.filename, item.id]))
  const sourceMedia = design === 'tijarat' ? portfolioMedia.filter((item) => item.project === 'tijarat') : design ? [] : hrPortalOnly ? portfolioMedia.filter((item) => item.project === 'tijarat-hr-portal') : portfolioMedia
  for (const item of sourceMedia) {
    await access(path.resolve('public/company/projects', item.filename))
    if (!media.has(item.filename)) {
      uploads.push(item)
      media.set(item.filename, `__media:${item.filename}`)
    }
  }
  const hrGallery = portfolioMedia
    .filter((item) => item.project === 'tijarat-hr-portal')
    .map((item) => ({ image: media.get(item.filename), caption: item.caption }))
  const assets: RefreshAssets = {
    screens: Object.fromEntries(media),
    tijaratImage: media.get('tijarat-invoices.webp') || media.get('tijarat-invoicing.png'),
    tijaratGallery: portfolioMedia
      .filter((item) => item.project === 'tijarat')
      .map((item) => ({ image: media.get(item.filename), caption: item.caption })),
    hrDashboard: media.get('hr-portal-dashboard-20261209.webp'),
    hrSetup: media.get('hr-portal-company-setup-20261204.webp'),
    hrGallery,
  }
  const changes: Change[] = []
  const skippedDrafts: string[] = []
  function plan(collection: CollectionSlug, key: string, data: Data, current?: Data) {
    if (hrPortalOnly && !(
      (collection === 'pages' && ['home', 'products', 'hr-portal'].includes(key)) ||
      (collection === 'projects' && key === 'tijarat-hr-portal')
    )) return
    if (current && current._status !== 'published') {
      skippedDrafts.push(`${collection}/${key}`)
      return
    }
    if (
      current &&
      equal(Object.fromEntries(Object.keys(data).map((key) => [key, current[key]])), data)
    )
      return
    changes.push({ collection, key, id: current?.id, before: current, data })
  }
  const shared = ['contact', 'faqs', 'call-to-action'].map((slug) =>
    records['shared-sections'].find((item) => item.slug === slug),
  )
  if (shared.some((item) => !item))
    throw new Error(
      'Seed the dedicated preview first: the shared Contact, FAQ and CTA records are required.',
    )
  const endings = shared.map((item) => ({
    blockType: 'sharedSection',
    enabled: true,
    section: item!.id,
  }))
  if (design) {
    for (const collection of ['pages', 'shared-sections'] as const) {
      for (const current of records[collection]) {
        if ((design === 'tijarat') !== (current.slug === 'tijarat')) continue
        const update = designRefresh(collection, current, records, media)
        if (update.layout) plan(collection, current.slug, update, current)
      }
    }
  } else {
    for (const collection of [
      'pages',
      'services',
      'projects',
      'shared-sections',
    ] as CollectionSlug[]) {
      for (const current of records[collection]) {
        const update = refreshDocument(collection, current, assets)
        if (collection === 'projects') {
          const extra = projectPortfolioMedia(current.slug)
          if (extra.length) {
            const cover = extra.find((item) => item.cover)
            if (cover) update.coverImage = media.get(cover.filename)
            const currentGallery = current.gallery || []
            const curatedIDs = new Set(extra.map((item) => String(media.get(item.filename))))
            const legacyIDs = new Set(
              (legacyPortfolioFiles[current.slug] || []).map((filename) =>
                String(media.get(filename)),
              ),
            )
            const retained = currentGallery.filter(
              (row: Data) => !curatedIDs.has(String(row.image)) && !legacyIDs.has(String(row.image)),
            )
            update.gallery = [
              ...extra.map((item) => ({
                ...(currentGallery.find(
                  (row: Data) => String(row.image) === String(media.get(item.filename)),
                ) || {}),
                image: media.get(item.filename),
                caption: item.caption,
              })),
              ...retained,
            ]
          }
          // Preserve the case-study section order and append only the newly researched paragraphs.
          if (['dockiship', 'eclinicassist'].includes(current.slug)) {
            const story = projectStoryFields(current.slug, endings)!
            update.content = story.content
            const detailedStory = story.sections.find(
              (section) => section.blockType === 'richContent',
            )!
            update.sections = (update.sections || current.sections || []).map((section: Data) =>
              section.blockType === 'richContent' && section.eyebrow === 'A CLOSER LOOK'
                ? { ...section, content: detailedStory.content }
                : section,
            )
          }
        }
        if (Object.keys(update).length) plan(collection, current.slug, update, current)
      }
    }
    for (const page of productPages(assets, endings))
      plan(
        'pages',
        page.slug,
        page,
        records.pages.find((item) => item.slug === page.slug),
      )
    const webService = records.services.find((item) => item.slug === 'custom-web-software')
    if (!webService) throw new Error('The Custom Web Software service is missing.')
    if (!records.projects.some((item) => item.slug === 'tijarat-hr-portal')) {
      const project = hrPortalProject(assets, webService.id, endings)
      plan('projects', project.slug, project)
    }
    for (const [index, faq] of faqs.entries()) {
      const previousQuestion = faq.question === 'Can our team manage the software after launch?'
        ? 'Will we be able to update this website ourselves?'
        : null
      const current = records.faqs.find((item) => item.question === faq.question || item.question === previousQuestion)
      plan(
        'faqs',
        faq.question,
        current
          ? { question: faq.question, answer: faq.answer }
          : { ...faq, featured: true, sortOrder: index, _status: 'published' },
        current,
      )
    }
    for (const post of postSeeds) {
      const current = records.posts.find((item) => item.slug === post.slug)
      if (current) plan('posts', post.slug, { excerpt: post.excerpt }, current)
    }
  }
  const settingsData = refreshSettings(settings)
  const settingsChanged = !equal(
    Object.fromEntries(Object.keys(settingsData).map((key) => [key, settings[key]])),
    settingsData,
  )
  const updateSettings = !design && !hrPortalOnly && settingsChanged && settings._status === 'published'
  if (!design && !hrPortalOnly && settingsChanged && !updateSettings) skippedDrafts.push('site-settings')
  const planData = {
    uploads: await Promise.all(uploads.map(async (item) => ({
      ...item,
      sha256: createHash('sha256').update(await readFile(path.resolve('public/company/projects', item.filename))).digest('hex'),
    }))),
    changes,
    settings: updateSettings ? { before: settings, data: settingsData } : null,
    skippedDrafts,
  }
  const digest = contentReleaseDigest(planData)
  const mode = `${release ? 'production' : 'local'}-${apply ? 'apply' : 'dry-run'}`
  const output = path.resolve(`.work/${scope}-content-${release ? 'release' : 'refresh'}-plan.json`)
  await mkdir(path.dirname(output), { recursive: true })
  // Retain the exact before/after record and source asset hashes for this publication.
  await writeFile(
    output,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        mode,
        scope,
        digest,
        ...planData,
      },
      null,
      2,
    ) + '\n',
  )
  console.log(
    JSON.stringify(
      {
        mode,
        scope,
        digest,
        uploads: uploads.map((item) => item.filename),
        changes: changes.map(
          (item) => `${item.id ? 'update' : 'create'} ${item.collection}/${item.key}`,
        ),
        settings: updateSettings,
        skippedDrafts,
        plan: output,
      },
      null,
      2,
    ),
  )
  if (apply) {
    if (release) {
      assertApprovedContentPlan(digest, approvedDigest)
      if (skippedDrafts.length)
        throw new Error('Production contains unpublished editorial drafts. Review the skipped records before publication.')
    }
    // Check every target before any editorial writes. A new draft or edit aborts the run.
    for (const item of changes.filter((item) => item.id)) {
      const latest = (await payload.findByID({
        collection: item.collection,
        id: item.id!,
        depth: 0,
        draft: true,
        overrideAccess: true,
      })) as Data
      if (latest.updatedAt !== item.before?.updatedAt || latest._status !== 'published')
        throw new Error(`Content changed during preflight: ${item.collection}/${item.key}.`)
    }
    if (updateSettings) {
      const latest = await payload.findGlobal({
        slug: 'site-settings',
        depth: 0,
        draft: true,
        overrideAccess: true,
      })
      if (latest.updatedAt !== settings.updatedAt || latest._status !== 'published')
        throw new Error('Site settings changed during preflight.')
    }
    const transactionID = await payload.db.beginTransaction()
    // SQLite previews disable transactions; production PostgreSQL must remain atomic.
    if (!transactionID && (release || databaseHost)) throw new Error('A content publication transaction could not be started.')
    const req = await createLocalReq({ req: transactionID ? { transactionID } : {} }, payload)
    try {
      for (const item of uploads) {
        const created = await payload.create({
          collection: 'media',
          filePath: path.resolve('public/company/projects', item.filename),
          overrideAccess: true,
          req,
          data: { alt: item.alt, caption: item.caption, credit: item.credit },
        })
        media.set(item.filename, created.id)
      }
      const resolveMedia = (value: any): any => {
        if (typeof value === 'string' && value.startsWith('__media:'))
          return media.get(value.slice('__media:'.length))
        if (Array.isArray(value)) return value.map(resolveMedia)
        if (value && typeof value === 'object')
          return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [key, resolveMedia(item)]),
          )
        return value
      }
      for (const item of changes) {
        const data = { ...resolveMedia(item.data), _status: 'published' }
        if (item.id)
          await payload.update({
            collection: item.collection,
            id: item.id,
            overrideAccess: true,
            req,
            data,
          })
        else await payload.create({ collection: item.collection, overrideAccess: true, req, data })
      }
      if (updateSettings)
        await payload.updateGlobal({
          slug: 'site-settings',
          overrideAccess: true,
          req,
          data: { ...settingsData, _status: 'published' },
        })
      if (transactionID) await payload.db.commitTransaction(transactionID)
    } catch (error) {
      if (transactionID) await payload.db.rollbackTransaction(transactionID)
      throw error
    }
    console.log(release ? `Production content published. Reviewed plan: ${digest}` : 'Local CMS update complete. No remote publication or deployment performed.')
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await payload.destroy()
  process.exit(process.exitCode || 0)
}
