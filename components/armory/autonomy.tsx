'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Reveal } from './reveal'

const STATS = [
  { value: 8200, suffix: '+', label: 'Pipelines running autonomously' },
  { value: 99.99, suffix: '%', label: 'Uptime across customer workloads', decimals: 2 },
  { value: 47, suffix: 'ms', label: 'Median end-to-end latency' },
  { value: 0, suffix: '', label: 'Pager alerts last quarter', display: 'Zero' },
]

const INTEGRATIONS = [
  'Snowflake',
  'Databricks',
  'BigQuery',
  'Kafka',
  'Postgres',
  'dbt',
  'Airflow',
  'S3',
  'Redshift',
  'Kinesis',
]

function Counter({
  value,
  suffix,
  decimals = 0,
  display,
}: {
  value: number
  suffix: string
  decimals?: number
  display?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState(display ?? `0${suffix}`)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (display) {
      setText(display)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(`${value.toFixed(decimals)}${suffix}`)
      return
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const duration = 1100
          const start = performance.now()
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - t, 3)
            setText(`${(value * eased).toFixed(decimals)}${suffix}`)
            if (t < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          obs.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value, suffix, decimals, display])

  return <span ref={ref}>{text}</span>
}

export function Autonomy() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-background lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal variant="fade" duration={500} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-yellow">
            Engineered for autonomy
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Set the outcome. Armory handles the rest.
          </h2>
        </Reveal>

        <Reveal variant="up" duration={450} delay={100} className="mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-2xl shadow-black/40">
            <Image
              src="/armory/dashboard.png"
              alt="Armory autonomy console monitoring live pipelines"
              width={1600}
              height={1000}
              className="h-auto w-full"
            />
          </div>
        </Reveal>

        <dl className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              as="div"
              key={s.label}
              variant="up"
              duration={350}
              delay={i * 120}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
            >
              <dt className="font-heading text-3xl font-bold text-yellow sm:text-4xl">
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals}
                  display={s.display}
                />
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/60">{s.label}</dd>
            </Reveal>
          ))}
        </dl>

        {/* integration marquee */}
        <div className="relative mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-10">
            {[...INTEGRATIONS, ...INTEGRATIONS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-heading text-lg font-semibold text-white/40"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
