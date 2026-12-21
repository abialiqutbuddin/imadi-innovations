import assert from 'node:assert/strict'
import test from 'node:test'
import { parseTijaratPlans, tijaratAppLink, tijaratCampaign } from '../src/lib/tijarat-signup'

test('Tijarat sign-up and login use the application hash routes', () => {
  assert.equal(tijaratAppLink('signup'), 'https://tijarat.imadi-innovations.com/#/signup')
  assert.equal(tijaratAppLink('login'), 'https://tijarat.imadi-innovations.com/#/login')
})

test('only campaign fields survive language changes and the application handoff', () => {
  const query =
    '?utm_source=meta&utm_campaign=family%20shops&email=private&next=/somewhere&fbclid=abc&token=secret'
  const clean = tijaratCampaign(query)
  assert.deepEqual(Object.fromEntries(clean), {
    utm_source: 'meta',
    utm_campaign: 'family shops',
    fbclid: 'abc',
  })
  const url = new URL(tijaratAppLink('signup', query))
  assert.equal(url.searchParams.toString(), clean.toString())
  assert.equal(url.hash, '#/signup')
  assert.equal(tijaratCampaign('gclid=' + 'x'.repeat(513) + '&utm_medium=%20').size, 0)
})

const plan = {
  id: 'basic',
  name: 'Starter',
  currency: 'PKR',
  planType: 'paid',
  isActive: true,
  monthlyPrice: 1499,
  yearlyPrice: 14999,
  limits: { users: 2, devices: 4 },
  maxWarehouses: 1,
  modules: { offlineMode: true, fbr: false },
}
test('pricing uses current PKR amounts and limits, ordered by monthly price', () => {
  const results = parseTijaratPlans({
    ok: true,
    plans: [{ ...plan, id: 'pro', name: 'Pro', monthlyPrice: 4499, yearlyPrice: 44999 }, plan],
  })
  assert.deepEqual(
    results.map((p) => [p.id, p.monthlyPrice, p.yearlyPrice]),
    [
      ['basic', 1499, 14999],
      ['pro', 4499, 44999],
    ],
  )
  assert.deepEqual(results[0], {
    id: 'basic',
    name: 'Starter',
    monthlyPrice: 1499,
    yearlyPrice: 14999,
    users: 2,
    devices: 4,
    warehouses: 1,
    advancedAccounting: false,
    businessAI: false,
    offline: true,
    fbr: false,
  })
})

test('a missing or invalid catalogue cannot display invented prices or inactive plans', () => {
  for (const invalid of [null, {}, { ok: false, plans: [plan] }, { ok: true, plans: null }])
    assert.deepEqual(parseTijaratPlans(invalid), [])
  const invalid = [
    { isActive: false },
    { currency: 'USD' },
    { planType: 'free_trial' },
    { monthlyPrice: NaN },
    { monthlyPrice: 0 },
    { yearlyPrice: 0 },
    { yearlyPrice: '14999' },
    { name: ' ' },
    { id: '' },
  ]
  assert.deepEqual(
    parseTijaratPlans({
      ok: true,
      plans: [null, ...invalid.map((entry) => ({ ...plan, ...entry }))],
    }),
    [],
  )
})
