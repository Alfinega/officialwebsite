'use client'

import { useEffect } from 'react'

/**
 * Smooth scrolling on desktop only. Skipped on touch devices (native momentum
 * scrolling is better and cheaper there) and when the visitor prefers reduced motion.
 * Lenis is imported lazily so phones never download it. CHG-2026-12-11-10
 */
export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches
    if (mq('(prefers-reduced-motion: reduce)') || !mq('(pointer: fine)')) return
    let raf = 0
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null
    let cancelled = false
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      lenis = new Lenis({ duration: 1.05, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
      const tick = (time: number) => { lenis?.raf(time); raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }).catch(() => {})
    return () => { cancelled = true; cancelAnimationFrame(raf); lenis?.destroy() }
  }, [])

  return <>{children}</>
}
