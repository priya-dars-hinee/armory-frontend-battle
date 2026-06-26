'use client'

import Image from 'next/image'
import { Reveal } from './reveal'
import { ArrowPath, ChartPie, LinkSolid } from './icons'

const POINTS = [
  {
    icon: ArrowPath,
    title: 'Self-improving',
    body: 'Models retrain on your drift signals automatically, so accuracy compounds instead of decaying.',
  },
  {
    icon: ChartPie,
    title: 'Cost-aware by design',
    body: 'Spend forecasting and auto-scaling keep your infrastructure bill flat as volume grows.',
  },
  {
    icon: LinkSolid,
    title: 'Open by default',
    body: 'Everything is portable — open formats, exportable logic, no proprietary lock-in, ever.',
  },
]

export function LongTerm() {
  return (
    <section className="overflow-hidden bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal variant="right" duration={600}>
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Built for the long term
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            An engine that gets smarter while you sleep
          </h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Armory is architected to outlast the next platform migration. It adapts to your data,
            your scale, and your budget — without re-platforming.
          </p>

          <ul className="mt-8 flex flex-col gap-6">
            {POINTS.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                variant="fade"
                duration={350}
                delay={300 + i * 150}
                className="flex gap-4"
              >
                <span className="inline-grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-yellow">
                  <p.icon className="size-5" />
                </span>
                <span>
                  <span className="block font-heading font-semibold">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="scale" duration={500} className="relative mx-auto w-full max-w-md">
          <div className="animate-float relative aspect-square">
            <Image
              src="/armory/neural-eye.png"
              alt="Abstract neural core representing Armory's adaptive intelligence"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 28rem, 80vw"
            />
          </div>
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow/20 blur-3xl"
          />
        </Reveal>
      </div>
    </section>
  )
}
