'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ArrowTrendingUp } from './icons'

export function Hero() {
  const gridRef = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const easing = 'cubic-bezier(0.22, 1, 0.36, 1)'

    const reveal = (el: HTMLElement | null, kf: Keyframe[], opts: KeyframeAnimationOptions) => {
      if (!el) return
      if (reduce) {
        el.style.opacity = '1'
        el.style.transform = 'none'
        return
      }
      el.animate(kf, { easing, fill: 'both', ...opts })
    }

    reveal(gridRef.current, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 })
    reveal(
      h1Ref.current,
      [
        { opacity: 0, transform: 'translateY(30px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 400 },
    )
    reveal(
      subRef.current,
      [
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 350, delay: 100 },
    )
    reveal(
      ctaRef.current,
      [
        { opacity: 0, transform: 'scale(0.9)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 300, delay: 200 },
    )
    reveal(
      visualRef.current,
      [
        { opacity: 0, transform: 'translateY(40px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: 450, delay: 250 },
    )
  }, [])

  return (
    <section id="top" className="relative overflow-hidden bg-background text-foreground">
      {/* Grid background */}
      <div
        ref={gridRef}
        aria-hidden
        className="grid-bg grid-bg-fade pointer-events-none absolute inset-0 text-foreground"
        style={{ opacity: 0 }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 text-center lg:px-8 lg:pt-40">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-yellow" />
          Autonomous data automation, now in production
        </div>

        <h1
          ref={h1Ref}
          className="mx-auto mt-6 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          style={{ opacity: 0 }}
        >
          Turn raw signals into{' '}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">decisions</span>
            <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-yellow/60 sm:bottom-2 sm:h-4" />
          </span>{' '}
          at machine speed
        </h1>

        <p
          ref={subRef}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          style={{ opacity: 0 }}
        >
          Armory is the AI-driven platform that builds, deploys, and governs data pipelines
          autonomously — so your team ships logic at scale without ever wiring a cron job again.
        </p>

        <div
          ref={ctaRef}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ opacity: 0 }}
        >
          <a
            href="#pricing"
            className="group inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            Start automating
            <ArrowTrendingUp className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#platform"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            See the platform
          </a>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          No credit card required · SOC 2 Type II · 14-day trial
        </p>

        {/* Product visual */}
        <div
          ref={visualRef}
          className="relative mx-auto mt-14 max-w-5xl"
          style={{ opacity: 0 }}
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-ink shadow-2xl shadow-black/20 ring-1 ring-black/5">
            <Image
              src="/armory/dashboard.png"
              alt="Armory dashboard showing automated data pipelines and live metrics"
              width={1600}
              height={1000}
              priority
              className="h-auto w-full"
            />
          </div>
          <div
            aria-hidden
            className="absolute -inset-x-8 -bottom-8 -z-10 h-40 bg-yellow/20 blur-3xl"
          />
        </div>
      </div>
    </section>
  )
}
