'use client'

import { useEffect, useRef } from 'react'
import { Reveal } from './reveal'

type Billing = 'monthly' | 'annual'
type Currency = 'USD' | 'EUR' | 'GBP'

const RATES: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
}

const PLANS = [
  {
    name: 'Starter',
    base: 49,
    blurb: 'For small teams automating their first pipelines.',
    features: ['Up to 25 pipelines', '5 connected sources', 'Daily scheduling', 'Email support'],
    featured: false,
  },
  {
    name: 'Scale',
    base: 199,
    blurb: 'For data teams running production at scale.',
    features: [
      'Unlimited pipelines',
      '200+ connected sources',
      'Real-time orchestration',
      'Column-level lineage',
      'Priority support',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    base: null,
    blurb: 'For organizations with governance and SLA needs.',
    features: ['Dedicated VPC', 'SSO & SCIM', 'Custom SLAs', 'Solutions engineering'],
    featured: false,
  },
]

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-4 shrink-0 text-yellow"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function Pricing() {
  const billingRef = useRef<Billing>('monthly')
  const currencyRef = useRef<Currency>('USD')
  const rootRef = useRef<HTMLDivElement>(null)

  // Format a base USD monthly price into the active currency + billing period.
  const format = (base: number) => {
    const { symbol, rate } = RATES[currencyRef.current]
    const monthly = base * rate
    const value = billingRef.current === 'annual' ? monthly * 0.8 : monthly
    return `${symbol}${Math.round(value)}`
  }

  // Imperatively repaint prices + control states. No React state => no re-render.
  const repaint = () => {
    const root = rootRef.current
    if (!root) return

    root.querySelectorAll<HTMLElement>('[data-price]').forEach((el) => {
      const base = Number(el.dataset.price)
      el.textContent = format(base)
    })
    root.querySelectorAll<HTMLElement>('[data-period-note]').forEach((el) => {
      el.textContent = billingRef.current === 'annual' ? 'billed annually' : 'billed monthly'
    })

    root.querySelectorAll<HTMLElement>('[data-toggle]').forEach((btn) => {
      const group = btn.dataset.toggle as 'billing' | 'currency'
      const val = btn.dataset.value
      const activeVal = group === 'billing' ? billingRef.current : currencyRef.current
      const isActive = val === activeVal
      btn.setAttribute('aria-pressed', String(isActive))
      btn.classList.toggle('bg-background', isActive)
      btn.classList.toggle('text-foreground', isActive)
      btn.classList.toggle('shadow-sm', isActive)
      btn.classList.toggle('text-muted-foreground', !isActive)
    })
  }

  useEffect(() => {
    repaint()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onBilling = (v: Billing) => () => {
    billingRef.current = v
    repaint()
  }
  const onCurrency = (v: Currency) => () => {
    currencyRef.current = v
    repaint()
  }

  return (
    <section id="pricing" className="bg-background py-20 lg:py-28">
      <div ref={rootRef} className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal variant="up" duration={400} className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Pricing
          </p>
          <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Simple plans that scale with your data
          </h2>
        </Reveal>

        {/* controls */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
            <button
              type="button"
              data-toggle="billing"
              data-value="monthly"
              onClick={onBilling('monthly')}
              className="rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
            >
              Monthly
            </button>
            <button
              type="button"
              data-toggle="billing"
              data-value="annual"
              onClick={onBilling('annual')}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
            >
              Annual
              <span className="rounded-full bg-yellow px-2 py-0.5 text-[11px] font-semibold text-ink">
                -20%
              </span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
            {(Object.keys(RATES) as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                data-toggle="currency"
                data-value={c}
                onClick={onCurrency(c)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* plans */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal
              key={plan.name}
              variant="up"
              duration={350}
              delay={i * 120}
              className={`flex flex-col rounded-2xl border p-7 ${
                plan.featured
                  ? 'border-yellow bg-card shadow-[0_24px_60px_-30px_rgba(255,200,1,0.55)]'
                  : 'border-border bg-card'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full bg-yellow px-2.5 py-1 text-xs font-semibold text-ink">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plan.blurb}</p>

              <div className="mt-6 flex items-end gap-1.5">
                {plan.base === null ? (
                  <span className="font-heading text-4xl font-bold">Custom</span>
                ) : (
                  <>
                    <span
                      data-price={plan.base}
                      className="font-heading text-4xl font-bold tabular-nums"
                    >
                      {`$${plan.base}`}
                    </span>
                    <span className="pb-1 text-sm text-muted-foreground">/mo</span>
                  </>
                )}
              </div>
              {plan.base !== null && (
                <p data-period-note className="mt-1 text-xs text-muted-foreground">
                  billed monthly
                </p>
              )}

              <a
                href="#"
                className={`mt-6 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-transform hover:scale-[1.02] ${
                  plan.featured
                    ? 'bg-yellow text-ink'
                    : 'bg-ink text-background'
                }`}
              >
                {plan.base === null ? 'Talk to sales' : 'Start free trial'}
              </a>

              <ul className="mt-7 flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-foreground">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
