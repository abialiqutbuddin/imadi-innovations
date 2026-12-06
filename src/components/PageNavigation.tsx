'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/** New pages open at the top; hash links and history restoration retain native routing. */
export function PageNavigation() {
  const pathname = usePathname()
  const previousPath = useRef(pathname)
  const historyTarget = useRef<string | null>(null)

  useEffect(() => {
    const rememberHistoryTarget = () => {
      historyTarget.current = window.location.pathname
    }
    // Capture history changes before the router handles the event.
    window.addEventListener('popstate', rememberHistoryTarget, true)
    return () => window.removeEventListener('popstate', rememberHistoryTarget, true)
  }, [])

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    const restoringHistory = historyTarget.current === pathname
    historyTarget.current = null
    if (restoringHistory || window.location.hash) return

    // Run after the router's layout work, independently of CSS smooth scrolling.
    const frame = requestAnimationFrame(() =>
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' }),
    )
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}
