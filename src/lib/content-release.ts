import { createHash } from 'node:crypto'

/** Production publication is an explicit, target-specific release operation. */
export function assertContentReleaseTarget(environment: Readonly<Record<string, string | undefined>>) {
  let database: URL
  try {
    database = new URL(environment.DATABASE_URL || '')
  } catch {
    throw new Error('Content publication requires the dedicated production PostgreSQL database.')
  }
  if (
    environment.NODE_ENV !== 'production' ||
    environment.PAYLOAD_DB_PUSH !== 'false' ||
    environment.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, '') !== 'https://imadi-innovations.com' ||
    !['postgres:', 'postgresql:'].includes(database.protocol) ||
    !['localhost', '127.0.0.1', '[::1]'].includes(database.hostname) ||
    database.pathname !== '/imadi_production'
  ) {
    throw new Error('Content publication target does not match the reviewed Imadi production environment.')
  }
}

/** Stable across JSON key order; array order remains editorially significant. */
export function contentReleaseDigest(plan: unknown): string {
  const canonical = (value: any): any => {
    if (Array.isArray(value)) return value.map(canonical)
    if (value && typeof value === 'object')
      return Object.fromEntries(Object.keys(value).sort().filter((key) => value[key] !== undefined)
        .map((key) => [key, canonical(value[key])]))
    return value
  }
  return createHash('sha256').update(JSON.stringify(canonical(plan))).digest('hex')
}

export function assertApprovedContentPlan(actual: string, approved: string) {
  if (!/^[a-f0-9]{64}$/.test(approved) || approved !== actual)
    throw new Error('The production content plan changed or was not approved. Review the current plan before applying it.')
}
