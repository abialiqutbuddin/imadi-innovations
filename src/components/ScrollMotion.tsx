'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Animate only the elements entering view. Never depend on JS to unhide content.
const headings =
  '.studio-heading, .section-intro, .case-section-title, .case-overview__copy, .faq-info, .contact-grid > div:first-child'
const panels =
  '.work-item, .studio-product, .project-card, .post-card, .problem-card, .testimonial-card, .cta-panel, .service-screen, .case-overview__image, .product-image, .image-gallery figure, .split-section > .picture'
const rows =
  '.service-choice button, .process-track button, .service-highlights article, .case-challenges article, .faq-list details, .studio-tools a, .contact-channel, .split-section > div:not(.picture), .case-story .prose, .case-results__grid > article, .case-facts > div, .statistics > div, .service-benefits .container > h2'
const targets = [headings, panels, rows, '.contact-grid form, .footer-grid > div'].join(', ')

export function ScrollMotion() {
  const pathname = usePathname()
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!window.IntersectionObserver || !Element.prototype.animate) return
    const animations = new Set<Animation>()
    let seen: WeakSet<Element>
    let initial: WeakSet<Element>
    const observer = new IntersectionObserver((entries) => {
      // Only stagger neighbours that actually share a row or enter together.
      const siblings = new Map<Element, number>()
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          initial.delete(entry.target)
          continue
        }
        const node = entry.target
        observer.unobserve(node)
        const top = entry.boundingClientRect.top
        if (
          !node.isConnected ||
          top < 64 ||
          // Keep already visible server-rendered content steady during hydration.
          (initial.has(node) && top < window.innerHeight - 60) ||
          node.matches(':focus-within, :target') ||
          document.hidden ||
          reduced.matches
        )
          continue
        const parent = node.closest('.service-explorer') ?? node.parentElement!
        const index = siblings.get(parent) || 0
        siblings.set(parent, index + 1)
        const panel = node.matches(panels)
        const title = node.matches(headings)
        const distance = panel ? 44 : title ? 28 : 18
        const from: Keyframe = { opacity: 0, translate: '0 ' + distance + 'px' }
        const to: Keyframe = { opacity: 1, translate: '0 0' }
        if (panel) {
          from.transform = 'perspective(1100px) rotateX(7deg) scale(.974)'
          to.transform = 'perspective(1100px) rotateX(0) scale(1)'
        }
        const motion = node.animate([from, to], {
          duration: panel ? 790 : title ? 650 : 520,
          delay: Math.min(index, 3) * (panel ? 95 : 60),
          easing: 'cubic-bezier(.2,.78,.2,1)',
          fill: 'backwards',
        })
        animations.add(motion)
        motion.onfinish = motion.oncancel = () => animations.delete(motion)
      }
    })

    const observe = (root: Element, mounted = false) => {
      const watch = (element: Element) => {
        if (seen.has(element) || element.parentElement?.closest(headings)) return
        seen.add(element)
        if (mounted) initial.add(element)
        observer.observe(element)
      }
      if (root.matches(targets)) watch(root)
      root.querySelectorAll(targets).forEach(watch)
    }
    // Streamed routes and filtered portfolios can add cards after mount.
    const updates = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes) if (node instanceof Element) observe(node)
    })
    const stop = () => {
      updates.disconnect()
      observer.disconnect()
      for (const animation of animations) animation.cancel()
      animations.clear()
    }
    const start = () => {
      stop()
      if (reduced.matches) return
      seen = new WeakSet<Element>()
      initial = new WeakSet<Element>()
      const main = document.querySelector('main')
      if (main) {
        observe(main, true)
        updates.observe(main, { childList: true, subtree: true })
      }
      const footer = document.querySelector('.site-footer')
      if (footer) observe(footer, true)
    }
    start()
    reduced.addEventListener('change', start)
    return () => {
      reduced.removeEventListener('change', start)
      stop()
    }
  }, [pathname])
  return null
}
