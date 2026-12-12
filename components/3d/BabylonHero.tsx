'use client'

// ─────────────────────────────────────────────────────────────────────────────
// BabylonHero — 3D background on every device that can render it.
// CHG-2026-12-11-10, revised CHG-2026-12-12-04 (3D on phones, at the CEO's request)
//
// Loads on phones, tablets and desktops. It is skipped only when:
//   • the visitor turned on "reduce motion" or "data saver" (their explicit choice)
//   • WebGL is unavailable, or the device reports under 2 GB of RAM
// Cost control: the engine chunk (~820 KB compressed) is fetched only once the hero
// is on screen and the browser is idle, so it never delays the first paint or the
// text; ResponsiveRig caps render resolution at 1.5× on touch devices and keeps
// scenes framed in portrait; Engine renders only while visible.
// The CSS backdrop (.hero-backdrop) shows underneath until the canvas fades in,
// and stays as the design whenever 3D is skipped.
//
// HEIGHT: <Engine> renders a canvas at height:100%, so every ancestor needs a
// concrete height. Callers (HeroSection, PageHero) provide it.
// ─────────────────────────────────────────────────────────────────────────────

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { BabylonErrorBoundary } from './BabylonErrorBoundary'

const BabylonSceneInner = dynamic(() => import('./BabylonSceneInner'), { ssr: false, loading: () => null })

export type SceneVariant =
  | 'home'
  | 'about-hub' | 'about-story' | 'about-team' | 'about-why'
  | 'services-hub' | 'svc-web' | 'svc-app' | 'svc-seo' | 'svc-branding' | 'svc-media' | 'svc-event' | 'svc-archviz' | 'svc-security'
  | 'portfolio-hub' | 'portfolio-web' | 'portfolio-branding' | 'portfolio-video'
  | 'blog-hub' | 'blog-website' | 'blog-seo' | 'blog-branding' | 'blog-ads' | 'blog-nextjs' | 'blog-app' | 'blog-vitals' | 'blog-security' | 'blog-media'
  | 'pricing' | 'careers' | 'contact'
  | 'legal-privacy' | 'legal-terms' | 'legal-data'

interface BabylonHeroProps {
  variant?: SceneVariant
  containerStyle?: CSSProperties
  className?: string
  /** Smaller models in the top-right corner, for heroes with long headlines */
  compact?: boolean
}

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }

function canRun3D(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    const n = navigator as Nav
    if (n.connection?.saveData) return false
    if (n.deviceMemory !== undefined && n.deviceMemory < 2) return false
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

export default function BabylonHero({ variant = 'home', containerStyle, className, compact }: BabylonHeroProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState(false)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (!canRun3D()) return
    const el = ref.current
    if (!el) return
    let idle: number | undefined
    const start = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      if (ric) idle = ric(() => setLoad(true), { timeout: 3000 })
      else idle = window.setTimeout(() => setLoad(true), 1200)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect() } }, { rootMargin: '100px' })
    io.observe(el)
    return () => {
      io.disconnect()
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback
      if (idle !== undefined) { if (cic) cic(idle); else clearTimeout(idle) }
    }
  }, [])

  // Fade the canvas in once the chunk has loaded, so it never pops
  useEffect(() => { if (load) { const t = setTimeout(() => setShown(true), 300); return () => clearTimeout(t) } }, [load])

  return (
    <div ref={ref} className={className} aria-hidden="true" style={{ position: 'relative', width: '100%', height: '100%', ...containerStyle }}>
      <div className="hero-backdrop" data-variant={variant.split('-')[0]} />
      {load && (
        <BabylonErrorBoundary>
          <div style={{ position: 'absolute', inset: 0, opacity: shown ? 1 : 0, transition: 'opacity 1.2s ease' }}>
            <BabylonSceneInner variant={variant} compact={compact} />
          </div>
        </BabylonErrorBoundary>
      )}
    </div>
  )
}
