'use client'

import { useId, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import type { Document } from '@/lib/content'
import { Picture } from './ui'
import { LineIcon, SectionTitle } from './Studio'

export function Services({ block, services }: { block: Document; services: Document[] }) {
  const [selected, setSelected] = useState(0)
  const id = useId()
  if (!services.length) return null
  return (
    <section id={block.anchor || undefined} className="studio-section studio-services">
      <div className="studio-wrap">
        <SectionTitle block={block} />
        <div className="service-explorer">
          {services.map((service, i) => {
            const open = i === selected || (selected >= services.length && i === 0)
            return (
              <div key={service.id} className="service-choice">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={id + i}
                  onClick={(event) => {
                    const button = event.currentTarget
                    setSelected(open ? -1 : i)
                    requestAnimationFrame(() => {
                      if (button.getBoundingClientRect().top < 80)
                        button.scrollIntoView({ block: 'start' })
                    })
                  }}
                >
                  <LineIcon name={service.slug} />
                  {service.title}
                  <span aria-hidden>{open ? '−' : '+'}</span>
                </button>
                <div id={id + i} hidden={!open}>
                  <p>{service.summary}</p>
                  <Link className="studio-link" href={'/services/' + service.slug}>
                    Explore {service.title} <span aria-hidden>↗</span>
                  </Link>
                  <Link
                    className="service-screen"
                    aria-label={'View ' + service.title}
                    href={'/services/' + service.slug}
                  >
                    <Picture
                      media={service.image}
                      alt={service.title}
                      sizes="(max-width: 850px) 90vw, 50vw"
                    />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function Process({ block }: { block: Document }) {
  const [selected, setSelected] = useState(0)
  const id = useId()
  const steps: Document[] = block.steps || []
  const active = steps[selected] || steps[0]
  if (!active) return null
  return (
    <section id={block.anchor || undefined} className="studio-section studio-process">
      <div className="studio-wrap">
        <SectionTitle block={block} />
        <div
          className={
            steps.some((s) => s.title.length > 10) ? 'process-track long-steps' : 'process-track'
          }
          style={{ '--progress': (100 * selected) / steps.length + '%' } as CSSProperties}
        >
          {steps.map((step, i) => (
            <button
              key={step.id || i}
              type="button"
              aria-pressed={step === active}
              aria-controls={id}
              onClick={() => setSelected(i)}
            >
              <span>{step.number || String(i + 1).padStart(2, '0')}</span>
              {step.title}
            </button>
          ))}
        </div>
        <div id={id} aria-live="polite">
          <p key={active.id || selected}>{active.description}</p>
        </div>
      </div>
    </section>
  )
}
