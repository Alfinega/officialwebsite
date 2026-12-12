'use client'

import { useScene } from 'react-babylonjs'
import { useEffect } from 'react'

// ─── ResponsiveRig — CHG-2026-12-12-04, camera framing moved to stage.tsx in CHG-2026-12-12-10 ──
// Keeps every scene affordable on phones:
//  • Resolution: render at most 1.5× device pixels on touch devices and 2× on
//    desktops. A 3× phone screen at full density costs 4× the GPU work for a
//    background nobody inspects pixel by pixel.
//  • The canvas is decoration: keep it out of the tab order (Babylon sets tabindex
//    when inputs attach); pointer-events are off in CSS so touches scroll the page.
export function ResponsiveRig() {
  const scene = useScene()
  useEffect(() => {
    if (!scene) return
    const engine = scene.getEngine()
    const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
    const maxRatio = touch ? 1.5 : 2
    const apply = () => {
      engine.getRenderingCanvas()?.setAttribute('tabindex', '-1')
      const dpr = Math.min(window.devicePixelRatio || 1, maxRatio)
      if (Math.abs(engine.getHardwareScalingLevel() - 1 / dpr) > 1e-3) engine.setHardwareScalingLevel(1 / dpr)
    }
    apply()
    const late = window.setTimeout(apply, 1500)
    const obs = engine.onResizeObservable.add(apply)
    return () => { clearTimeout(late); engine.onResizeObservable.remove(obs) }
  }, [scene])
  return null
}
