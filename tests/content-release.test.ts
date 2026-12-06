import assert from 'node:assert/strict'
import test from 'node:test'
import { assertApprovedContentPlan, assertContentReleaseTarget, contentReleaseDigest } from '../src/lib/content-release'

const target = {
  NODE_ENV: 'production', PAYLOAD_DB_PUSH: 'false',
  NEXT_PUBLIC_SERVER_URL: 'https://imadi-innovations.com',
  DATABASE_URL: 'postgresql://release:example@127.0.0.1:5432/imadi_production',
}

test('production content publication rejects other sites, databases and schema synchronization', () => {
  assert.doesNotThrow(() => assertContentReleaseTarget(target))
  for (const change of [
    { NODE_ENV: 'development' }, { PAYLOAD_DB_PUSH: 'true' },
    { NEXT_PUBLIC_SERVER_URL: 'http://localhost:3100' },
    { DATABASE_URL: 'postgresql://release:example@127.0.0.1:5432/other_business' },
    { DATABASE_URL: 'postgresql://release:example@remote.example/imadi_production' },
    { DATABASE_URL: 'file:review.db' },
  ]) assert.throws(() => assertContentReleaseTarget({ ...target, ...change }))
})

test('release approval covers record revisions, editorial ordering and source asset bytes', () => {
  const plan = { changes: [{ id: 1, updatedAt: 'before', data: { title: 'Reviewed', order: ['a', 'b'] } }], assetSHA: 'original' }
  const digest = contentReleaseDigest(plan)
  assert.equal(digest, contentReleaseDigest({ assetSHA: 'original', changes: [{ data: { order: ['a', 'b'], title: 'Reviewed' }, updatedAt: 'before', id: 1 }] }))
  assert.doesNotThrow(() => assertApprovedContentPlan(digest, digest))
  for (const changed of [
    { ...plan, assetSHA: 'changed' },
    { ...plan, changes: [{ ...plan.changes[0], updatedAt: 'newer edit' }] },
    { ...plan, changes: [{ ...plan.changes[0], data: { title: 'Reviewed', order: ['b', 'a'] } }] },
  ]) assert.throws(() => assertApprovedContentPlan(contentReleaseDigest(changed), digest))
  assert.throws(() => assertApprovedContentPlan(digest, ''))
})
