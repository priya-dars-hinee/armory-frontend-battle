'use client'

import { useState } from 'react'
import { Reveal } from './reveal'
import { ChevronDown } from './icons'

const FAQS = [
  {
    q: 'How is Armory different from a traditional orchestrator?',
    a: 'Orchestrators run the DAGs you write. Armory writes and rewrites them for you — profiling data, choosing execution plans, and healing failures autonomously so you describe outcomes instead of wiring tasks.',
  },
  {
    q: 'Do I have to move my data into Armory?',
    a: 'No. Armory runs against your existing warehouses, lakes, and streams. Compute can run in your VPC, and all formats stay open and exportable.',
  },
  {
    q: 'How does pricing scale as we grow?',
    a: 'Plans are based on active pipelines and sources, not raw volume. Cost-aware auto-scaling keeps spend predictable, and you can forecast bills directly in the console.',
  },
  {
    q: 'Is Armory secure and compliant?',
    a: 'Yes — SOC 2 Type II, HIPAA-ready governance, SSO/SCIM, and column-level lineage on every automated decision give you a complete, auditable trail.',
  },
  {
    q: 'How long does onboarding take?',
    a: 'Most teams connect their first sources and ship a production pipeline within a day. Enterprise rollouts include dedicated solutions engineering.',
  },
]

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-2xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-heading text-base font-semibold">{q}</span>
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
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  return (
    <section id="faq" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal variant="up" duration={400} className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            FAQ
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} variant="up" duration={300} delay={i * 80}>
              <Item q={f.q} a={f.a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
