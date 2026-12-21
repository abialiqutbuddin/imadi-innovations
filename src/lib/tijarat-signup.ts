/** Public application routes. Keep campaign parameters before Flutter's hash route. */
export const tijaratAppOrigin = 'https://tijarat.imadi-innovations.com'
export const tijaratPlansEndpoint =
  'https://tijaratbackend.imadi-innovations.com/api/v1/auth/signup/plans'

const campaignKeys = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'fbclid',
  'gclid',
]

export function tijaratCampaign(search: string): URLSearchParams {
  const input = new URLSearchParams(search)
  const campaign = new URLSearchParams()
  for (const key of campaignKeys) {
    const value = input.get(key)?.trim()
    if (value && value.length <= 512) campaign.set(key, value)
  }
  return campaign
}

export function tijaratAppLink(route: 'signup' | 'login', search = ''): string {
  const url = new URL(tijaratAppOrigin)
  url.search = tijaratCampaign(search).toString()
  url.hash = '/' + route
  return url.href
}

export type TijaratPlan = {
  id: string
  name: string
  monthlyPrice: number
  yearlyPrice: number
  users: number | null
  devices: number | null
  warehouses: number | null
  advancedAccounting: boolean
  businessAI: boolean
  offline: boolean
  fbr: boolean
}

/** Only advertise active, paid PKR plans with usable prices; never coerce missing data to zero. */
export function parseTijaratPlans(data: unknown): TijaratPlan[] {
  if (
    !data ||
    typeof data !== 'object' ||
    !('ok' in data) ||
    data.ok !== true ||
    !('plans' in data) ||
    !Array.isArray(data.plans)
  )
    return []
  const capacity = (value: unknown) =>
    typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : null
  return data.plans
    .flatMap((plan): TijaratPlan[] => {
      if (
        !plan ||
        plan.isActive !== true ||
        plan.planType !== 'paid' ||
        plan.currency !== 'PKR' ||
        typeof plan.id !== 'string' ||
        !plan.id.trim() ||
        typeof plan.name !== 'string' ||
        !plan.name.trim() ||
        typeof plan.monthlyPrice !== 'number' ||
        !Number.isFinite(plan.monthlyPrice) ||
        plan.monthlyPrice <= 0 ||
        typeof plan.yearlyPrice !== 'number' ||
        !Number.isFinite(plan.yearlyPrice) ||
        plan.yearlyPrice <= 0
      )
        return []
      return [
        {
          id: plan.id,
          name: plan.name,
          monthlyPrice: plan.monthlyPrice,
          yearlyPrice: plan.yearlyPrice,
          users: capacity(plan.limits?.users ?? plan.maxUsers),
          devices: capacity(plan.limits?.devices ?? plan.maxDevices),
          warehouses: capacity(plan.limits?.warehouses ?? plan.maxWarehouses),
          advancedAccounting: plan.modules?.advanced_accounting === true,
          businessAI: plan.modules?.ai_business_questions === true,
          offline: plan.modules?.offlineMode === true,
          fbr: plan.modules?.fbr === true,
        },
      ]
    })
    .sort((a, b) => a.monthlyPrice - b.monthlyPrice)
}
