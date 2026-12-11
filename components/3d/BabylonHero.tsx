'use client'

// ─────────────────────────────────────────────────────────────────────────────
// BabylonHero — 3D background, loaded only when the device can afford it.
// CHG-2026-12-11-10
//
// The Babylon.js chunk is ~820 KB compressed. Most visitors in Uganda browse on
// budget Android phones on prepaid data, so the 3D scene now loads only when ALL
// of these hold:
//   • viewport ≥ 900 px wide and a fine pointer (desktop / laptop)
//   • no "reduce motion" and no "data saver" setting
//   • ≥ 4 CPU cores and (if reported) ≥ 4 GB RAM, connection not 2G/3G
//   • WebGL is available
//   • the hero is on screen, and the browser is idle (never competes with LCP)
// Everyone else sees the CSS backdrop (.hero-backdrop), which is designed to
// stand on its own. Once loaded, the engine renders only while visible.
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
  | 'services-hub' | 'svc-web' | 'svc-seo' | 'svc-branding' | 'svc-media' | 'svc-archviz' | 'svc-security'
  | 'portfolio-hub' | 'portfolio-web' | 'portfolio-branding' | 'portfolio-video'
  | 'blog-hub' | 'blog-website' | 'blog-seo' | 'blog-branding' | 'blog-ads' | 'blog-nextjs' | 'blog-vitals'
  | 'pricing' | 'careers' | 'contact'
  | 'legal-privacy' | 'legal-terms' | 'legal-data'

interface BabylonHeroProps {
  variant?: SceneVariant
  containerStyle?: CSSProperties
  className?: string
}

type Nav = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } }

function canRun3D(): boolean {
  try {
    const mq = (q: string) => window.matchMedia(q).matches
    if (mq('(prefers-reduced-motion: reduce)')) return false
    if (!mq('(min-width: 900px)') || !mq('(pointer: fine)')) return false
    const n = navigator as Nav
    if (n.connection?.saveData) return false
    if (n.connection?.effectiveType && /(^|-)2g|3g/.test(n.connection.effectiveType)) return false
    if ((n.hardwareConcurrency ?? 4) < 4) return false
    if (n.deviceMemory !== undefined && n.deviceMemory < 4) return false
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

export default function BabylonHero({ variant = 'home', containerStyle, className }: BabylonHeroProps) {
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
      if (ric) idle = ric(() => setLoad(true), { timeout: 2500 })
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
            <BabylonSceneInner variant={variant} />
          </div>
        </BabylonErrorBoundary>
      )}
    </div>
  )
}
