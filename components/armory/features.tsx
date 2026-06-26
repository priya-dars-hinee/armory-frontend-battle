'use client'

import { useEffect, useRef, type ComponentType, type SVGProps } from 'react'
import { Reveal } from './reveal'
import { Cube, Cog, ChartPie, ArrowPath } from './icons'

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  body: string
}

const FEATURES: Feature[] = [
  {
    icon: Cube,
    title: 'Composable blocks',
    body: 'Drag battle-tested transforms into place. Every block is versioned, typed, and reusable across teams.',
  },
  {
    icon: Cog,
    title: 'Self-tuning engine',
    body: 'Armory continuously profiles your data and rewrites execution plans to keep latency and cost down.',
  },
  {
    icon: ChartPie,
    title: 'Live observability',
    body: 'Trace every record end-to-end with column-level lineage, anomaly alerts, and SLA dashboards.',
  },
  {
    icon: ArrowPath,
    title: 'Zero-touch retries',
    body: 'Failures heal themselves with idempotent checkpoints and intelligent backoff — no 3am pages.',
  },
]

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)
  const Icon = feature.icon

  useEffect(() => {
    const card = cardRef.current
    const icon = iconRef.current
    if (!card) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      card.style.opacity = '1'
      card.style.transform = 'none'
      return
    }
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)'
    const delay = index * 120
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          card.animate(
            [
              { opacity: 0, transform: 'scale(0.95)' },
              { opacity: 1, transform: 'scale(1)' },
            ],
            { duration: 350, delay, easing, fill: 'both' },
          )
          icon?.animate(
            [{ transform: 'rotate(-5deg)' }, { transform: 'rotate(0deg)' }],
            { duration: 200, delay: delay + 120, easing, fill: 'both' },
          )
          obs.unobserve(card)
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={cardRef}
      style={{ opacity: 0 }}
      className="group rounded-2xl border border-border bg-card p-6 transition-[transform,box-shadow] duration-150 ease-out hover:scale-[1.02] hover:shadow-[0_0_0_1px_rgba(255,200,1,0.4),0_18px_40px_-18px_rgba(255,200,1,0.35)]"
    >
      <span
        ref={iconRef}
        className="inline-grid size-11 place-items-center rounded-xl bg-ink text-yellow"
      >
        <Icon className="size-5" />
      </span>
      <h3 className="mt-5 font-heading text-lg font-semibold">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
    </div>
  )
}

export function Features() {
  return (
    <section id="features" className="relative bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal variant="up" duration={400} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            The toolkit
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to automate the boring half of data
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
