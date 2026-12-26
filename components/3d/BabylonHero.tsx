'use client'

// ─────────────────────────────────────────────────────────────────────────────
// BabylonHero — 3D background on every device that can render it.
// CHG-2026-12-11-10, revised CHG-2026-12-12-04 (3D on phones, at the CEO's request)
//
// Loads on phones, tablets and desktops. It is skipped only when:
//   • the visitor turned on "reduce motion" or "data saver" (their explicit choice)
//   • WebGL is unavailable, or the device reports under 2 GB of RAM
// Loading (CHG-2026-12-26-01): the 3D code is requested as soon as this file runs,
// alongside the page's own scripts, not after the page has gone idle. On the first
// page of a visit the branded loader waits for the scene (inside its existing 1.6 s
// cap), so page and 3D are revealed together. mount.ts holds the engine and scenes.
// The CSS backdrop (.hero-backdrop) shows underneath until the canvas fades in,
// and stays as the design whenever 3D is skipped or fails.
//
// HEIGHT: the canvas is height:100%, so every ancestor needs a
// concrete height. Callers (HeroSection, PageHero) provide it.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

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
    const gl = document.createElement('canvas').getContext('webgl2') ?? document.createElement('canvas').getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext() // free the test context at once
    return !!gl
  } catch { return false }
}

// PageLoader waits for this event, or skips the wait if the flag is set (see its HIDE script).
// This file can run after the load event, so the loader finds heroes by [data-hero3d].
type HeroWindow = Window & { __hero3d?: 'done' }
function settle() {
  const w = window as HeroWindow
  if (w.__hero3d === 'done') return
  w.__hero3d = 'done'
  window.dispatchEvent(new Event('hero3d'))
}

// One request per visit, started while the page is still loading
let code: Promise<typeof import('./mount')> | null = null
function loadCode() {
  return (code ??= import('./mount').catch(e => { code = null; throw e }))
}
const enabled = typeof window !== 'undefined' && canRun3D()
if (enabled) loadCode().catch(settle)
else if (typeof window !== 'undefined') settle()

export default function BabylonHero({ variant = 'home', containerStyle, className, compact }: BabylonHeroProps) {
  const host = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!enabled || !el) return
    let gone = false
    let dispose: (() => void) | undefined
    // A new canvas per mount: a disposed WebGL context cannot be reused
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'width:100%;height:100%;display:block;outline:none'
    canvas.tabIndex = -1
    el.appendChild(canvas)
    loadCode()
      // Let the browser breathe between running the engine code and building the scene
      .then(m => new Promise<typeof m>(r => setTimeout(() => r(m))))
      .then(m => { if (!gone) dispose = m.mountHero(canvas, variant, compact, () => { setShown(true); settle() }) })
      .catch(e => { console.warn('[BabylonHero] 3D scene failed to start:', e); settle() })
    return () => { gone = true; setShown(false); dispose?.(); canvas.remove() }
  }, [variant, compact])

  return (
    <div className={className} aria-hidden="true" style={{ position: 'relative', width: '100%', height: '100%', ...containerStyle }}>
      <div className="hero-backdrop" data-variant={variant.split('-')[0]} />
      <div ref={host} data-hero3d style={{ position: 'absolute', inset: 0, opacity: shown ? 1 : 0, transition: 'opacity 0.4s ease' }} />
    </div>
  )
}
