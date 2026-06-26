'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Reveal } from './reveal'
import { ChevronDown } from './icons'

const CASES = [
  {
    company: 'Northwind Capital',
    sector: 'Fintech',
    metric: '92% faster',
    headline: 'Reconciliation that used to take a week now closes overnight.',
    body: 'Armory replaced 40+ brittle scripts with one self-healing pipeline, cutting close time from 7 days to under 8 hours while passing every audit check automatically.',
    image: '/armory/case-fintech.png',
  },
  {
    company: 'Meridian Freight',
    sector: 'Logistics',
    metric: '3.1x throughput',
    headline: 'Routing decisions adapt to live conditions, not yesterday’s data.',
    body: 'Streaming telemetry flows straight into Armory, which re-optimizes routes in real time — tripling shipment throughput without adding headcount.',
    image: '/armory/case-logistics.png',
  },
  {
    company: 'Helix Health',
    sector: 'Healthcare',
    metric: '99.99% lineage',
    headline: 'Every patient-data transform is explainable and compliant.',
    body: 'Column-level lineage and policy enforcement gave Helix airtight HIPAA governance across thousands of automated jobs — with zero manual reviews.',
    image: '/armory/case-healthcare.png',
  },
]

export function Solutions() {
  const [active, setActive] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)

  // Context lock: a single `active` index drives both the desktop bento and the
  // mobile accordion, so the open item is preserved across resize.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section id="solutions" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal variant="up" duration={400} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Proven neural solutions
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Teams ship outcomes, not maintenance tickets
          </h2>
        </Reveal>

        <div className="mt-12">
          {isDesktop ? (
            <div className="grid grid-cols-5 gap-6">
              {/* selector list */}
              <ul className="col-span-2 flex flex-col gap-3">
                {CASES.map((c, i) => {
                  const open = i === active
                  return (
                    <li key={c.company}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        aria-pressed={open}
                        className={`w-full rounded-2xl border p-5 text-left transition-colors duration-300 ${
                          open
                            ? 'border-yellow bg-card shadow-sm'
                            : 'border-border bg-card/40 hover:border-foreground/20'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                            {c.sector}
                          </span>
                          <span className="rounded-full bg-yellow/15 px-2.5 py-1 text-xs font-semibold text-ink">
                            {c.metric}
                          </span>
                        </div>
                        <p className="mt-3 font-heading text-lg font-semibold">{c.company}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {c.headline}
                        </p>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* active visual */}
              <div className="group relative col-span-3 overflow-hidden rounded-2xl border border-border bg-ink">
                {CASES.map((c, i) => (
                  <div
                    key={c.company}
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      i === active ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={c.image}
                      alt={`${c.company} — ${c.sector} case study`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-background">
                      <p className="font-heading text-xl font-semibold text-white">{c.headline}</p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">{c.body}</p>
                    </div>
                  </div>
                ))}
                {/* keeps the aspect ratio of the absolutely positioned panel */}
                <div className="invisible aspect-[4/3] w-full" />
              </div>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {CASES.map((c, i) => {
                const open = i === active
                return (
                  <li
                    key={c.company}
                    className="overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    <button
                      type="button"
                      onClick={() => setActive(open ? -1 : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-3 p-5 text-left"
                    >
                      <span>
                        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                          {c.sector} · {c.metric}
                        </span>
                        <span className="mt-1 block font-heading text-lg font-semibold">
                          {c.company}
                        </span>
                      </span>
                      <ChevronDown
                        className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                      style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                            <Image
                              src={c.image}
                              alt={`${c.company} — ${c.sector} case study`}
                              fill
                              className="object-cover"
                              sizes="100vw"
                            />
                          </div>
                          <p className="mt-4 font-heading text-base font-semibold">{c.headline}</p>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {c.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
