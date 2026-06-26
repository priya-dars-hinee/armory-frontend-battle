'use client'

import { Reveal } from './reveal'
import { ArrowTrendingUp } from './icons'

export function Cta() {
  return (
    <section className="bg-background pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal
          variant="scale"
          duration={450}
          className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center text-background lg:px-8 lg:py-20"
        >
          <div
            aria-hidden
            className="grid-bg grid-bg-fade pointer-events-none absolute inset-0 text-white/40"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Put your data on autopilot
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-white/60">
              Join the teams shipping logic at scale with Armory. Spin up your first autonomous
              pipeline in minutes — no credit card required.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#"
                className="group inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
              >
                Start automating
                <ArrowTrendingUp className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Book a demo
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
