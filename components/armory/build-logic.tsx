'use client'

import { useEffect, useRef } from 'react'
import { Reveal } from './reveal'
import { Cube, Cog, ChartPie, LinkSolid } from './icons'

const STEPS = [
  {
    icon: LinkSolid,
    title: 'Connect',
    body: 'Snap on 200+ sources — warehouses, queues, APIs — with managed CDC and schema drift handling.',
  },
  {
    icon: Cube,
    title: 'Model',
    body: 'Describe outcomes in plain logic. Armory compiles them into optimized, typed execution graphs.',
  },
  {
    icon: Cog,
    title: 'Orchestrate',
    body: 'Runs scale elastically with dependency-aware scheduling and zero-downtime deploys.',
  },
  {
    icon: ChartPie,
    title: 'Govern',
    body: 'Policy, lineage, and audit baked in so every automated decision is explainable.',
  },
]

function Flowchart() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-line]'))
    if (reduce) {
      paths.forEach((p) => (p.style.strokeDashoffset = '0'))
      return
    }
    paths.forEach((p) => {
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = `${len}`
    })
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          paths.forEach((p, i) => {
            const len = p.getTotalLength()
            p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
              duration: 800,
              delay: i * 220,
              easing: 'ease-in-out',
              fill: 'forwards',
            })
          })
          obs.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative mx-auto max-w-3xl">
      <svg
        ref={svgRef}
        viewBox="0 0 600 200"
        className="w-full text-yellow"
        role="img"
        aria-label="Data flows from sources through Armory's autonomous core to governed outputs"
      >
        {/* connecting lines */}
        <path data-line d="M70 50 H230" fill="none" stroke="currentColor" strokeWidth="2" />
        <path data-line d="M70 150 H230" fill="none" stroke="currentColor" strokeWidth="2" />
        <path data-line d="M370 100 H520" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          data-line
          d="M230 50 C290 50 290 100 300 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          data-line
          d="M230 150 C290 150 290 100 300 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />

        {/* source nodes */}
        {[50, 150].map((y) => (
          <g key={y}>
            <rect x="20" y={y - 16} width="50" height="32" rx="8" className="fill-white/10" />
            <circle cx="45" cy={y} r="4" className="fill-white/70" />
          </g>
        ))}

        {/* output node */}
        <rect x="520" y="84" width="56" height="32" rx="8" className="fill-white/10" />
        <circle cx="548" cy="100" r="4" className="fill-yellow" />
      </svg>

      {/* central pulsing core */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-node-pulse grid size-20 place-items-center rounded-full bg-yellow text-ink shadow-[0_0_40px_rgba(255,200,1,0.45)]">
          <Cog className="size-8" />
        </div>
      </div>
    </div>
  )
}

export function BuildLogic() {
  return (
    <section id="platform" className="relative overflow-hidden bg-ink py-20 text-background lg:py-28">
      <div
        aria-hidden
        className="grid-bg grid-bg-fade pointer-events-none absolute inset-0 text-white/40"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal variant="up-lg" duration={500} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-yellow">
            The platform
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Build logic at scale, not glue code
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-white/60">
            One autonomous core ingests everything, decides how to run it, and ships governed
            outputs downstream — continuously.
          </p>
        </Reveal>

        <div className="mt-14">
          <Flowchart />
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal
              key={s.title}
              variant="up"
              duration={350}
              delay={i * 150}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="inline-grid size-11 place-items-center rounded-xl bg-yellow text-ink">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
