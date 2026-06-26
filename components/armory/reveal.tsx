'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

type Variant = 'up' | 'up-lg' | 'scale' | 'left' | 'right' | 'fade'

const VARIANTS: Record<Variant, { from: Keyframe; to: Keyframe }> = {
  up: {
    from: { opacity: 0, transform: 'translateY(30px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
  'up-lg': {
    from: { opacity: 0, transform: 'translateY(60px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
  },
  scale: {
    from: { opacity: 0, transform: 'scale(0.95)' },
    to: { opacity: 1, transform: 'scale(1)' },
  },
  left: {
    from: { opacity: 0, transform: 'translateX(-100px)' },
    to: { opacity: 1, transform: 'translateX(0)' },
  },
  right: {
    from: { opacity: 0, transform: 'translateX(100px)' },
    to: { opacity: 1, transform: 'translateX(0)' },
  },
  fade: {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
}

interface RevealProps {
  children: ReactNode
  as?: ElementType
  variant?: Variant
  /** ms */
  delay?: number
  /** ms — keep <=500 for entrance per spec */
  duration?: number
  className?: string
  once?: boolean
}

export function Reveal({
  children,
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  duration = 400,
  className,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [played, setPlayed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }

    const { from, to } = VARIANTS[variant]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !played) {
            el.animate([from, to], {
              duration,
              delay,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'both',
            })
            setPlayed(true)
            if (once) observer.unobserve(el)
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [variant, delay, duration, once, played])

  return (
    <Tag ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  )
}
