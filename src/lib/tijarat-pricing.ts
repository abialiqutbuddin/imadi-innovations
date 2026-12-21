import 'server-only'
import { cache } from 'react'
import { parseTijaratPlans, tijaratPlansEndpoint, type TijaratPlan } from './tijarat-signup'

// Public catalogue only: no customer account, credential or business data is fetched.
export const getTijaratPlans = cache(async (): Promise<TijaratPlan[]> => {
  try {
    const response = await fetch(tijaratPlansEndpoint, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(12000),
    })
    if (!response.ok) return []
    return parseTijaratPlans(await response.json())
  } catch {
    // Signup and the rest of the page remain available during catalogue outages.
    return []
  }
})
