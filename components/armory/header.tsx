'use client'

import { useEffect, useRef, useState } from 'react'
import { Cube, XMark } from './icons'

const NAV = [
  { label: 'Features', href: '#features' },
  { label: 'Platform', href: '#platform' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function Header() {
  const navRef = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Staggered nav entrance via Web Animations API (80ms, translateX(20px) -> 0)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !navRef.current) return
    const items = Array.from(navRef.current.children) as HTMLElement[]
    items.forEach((item, i) => {
      item.animate(
        [
          { opacity: 0, transform: 'translateX(20px)' },
          { opacity: 1, transform: 'translateX(0)' },
        ],
        { duration: 300, delay: i * 80, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' },
      )
    })
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <a href="#top" className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight">
          <span className="grid size-8 place-items-center rounded-md bg-ink text-yellow">
            <Cube className="size-4" />
          </span>
          Armory
        </a>

        <nav ref={navRef} className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
          >
            Get started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid size-10 place-items-center rounded-md border border-border bg-background/60 md:hidden"
        >
          {open ? (
            <XMark className="size-5" />
          ) : (
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 bg-foreground" />
              <span className="h-0.5 w-5 bg-foreground" />
              <span className="h-0.5 w-5 bg-foreground" />
            </span>
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-base font-medium text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <a href="#" className="rounded-full border border-border py-2.5 text-center text-sm font-semibold">
              Sign in
            </a>
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink py-2.5 text-center text-sm font-semibold text-background"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
