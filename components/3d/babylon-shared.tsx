'use client'

import { Vector3, Color3 } from '@babylonjs/core/Maths/math'
import { Camera } from '@babylonjs/core/Cameras/camera'
import { useScene } from 'react-babylonjs'
import { useEffect, useRef } from 'react'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'

// ─── Animation hook ────────────────────────────────────────────────────────────

export function useAnimation(fn: (t: number) => void) {
  const scene = useScene()
  const tRef = useRef(0)
  useEffect(() => {
    if (!scene) return
    // Advance by real elapsed time (0.01 per 1/60 s), so the animation runs at the
    // same speed on 60 Hz and 120 Hz screens. Clamp long gaps (tab switch) to one frame.
    const obs = scene.registerBeforeRender(() => {
      const dt = Math.min(scene.getEngine().getDeltaTime(), 50)
      tRef.current += 0.01 * (dt / (1000 / 60))
      fn(tRef.current)
    })
    return () => { scene.unregisterBeforeRender(obs as unknown as () => void) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene])
}

// ─── Typed mesh ref ────────────────────────────────────────────────────────────

export function useMeshRef() {
  return useRef<Mesh | null>(null)
}

// ─── Shared palette ────────────────────────────────────────────────────────────

export const BLUE   = new Color3(0.17, 0.44, 0.93)
export const GOLD   = new Color3(0.83, 0.65, 0.20)
export const GREEN  = new Color3(0.20, 0.75, 0.50)
export const PURPLE = new Color3(0.65, 0.35, 0.85)
export const CYAN   = new Color3(0.20, 0.75, 0.85)
export const RED    = new Color3(0.90, 0.40, 0.30)
export const WHITE  = new Color3(0.88, 0.88, 0.94)
export const GREY   = new Color3(0.45, 0.45, 0.55)

// ─── Scene primitives ──────────────────────────────────────────────────────────

export const stdCam = (radius = 6) => (
  <arcRotateCamera name="cam" alpha={-0.45} beta={1.1} radius={radius} target={Vector3.Zero()} />
)
export const stdLight = () => (
  <hemisphericLight name="l" intensity={0.88} direction={new Vector3(0, 1, 0)} />
)

// ─── ResponsiveRig — CHG-2026-12-12-04 ─────────────────────────────────────────
// Keeps every scene framed and affordable on phones:
//  • Portrait screens: fix the HORIZONTAL field of view, so objects that orbit up
//    to ~2 units from the centre stay on screen (Babylon fixes the vertical FOV by
//    default, which crops the sides on a 9:19.5 phone).
//  • Resolution: render at most 1.5× device pixels on touch devices and 2× on
//    desktops. A 3× phone screen at full density costs 4× the GPU work for a
//    background nobody inspects pixel by pixel.
export function ResponsiveRig() {
  const scene = useScene()
  useEffect(() => {
    if (!scene) return
    const engine = scene.getEngine()
    const touch = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
    const maxRatio = touch ? 1.5 : 2
    const apply = () => {
      // The canvas is decoration: keep it out of the tab order (Babylon sets tabindex
      // when inputs attach), and pointer-events are off in CSS so touches scroll the page.
      engine.getRenderingCanvas()?.setAttribute('tabindex', '-1')
      const dpr = Math.min(window.devicePixelRatio || 1, maxRatio)
      engine.setHardwareScalingLevel(1 / dpr)
      const cam = scene.activeCamera
      if (cam) {
        const aspect = engine.getRenderWidth() / Math.max(1, engine.getRenderHeight())
        const portrait = aspect < 1
        cam.fovMode = portrait ? Camera.FOVMODE_HORIZONTAL_FIXED : Camera.FOVMODE_VERTICAL_FIXED
        // 0.78 rad across the width keeps a ~2-unit orbit on screen while staying large
        cam.fov = portrait ? 0.78 : 0.8
        // Vertical placement on tall phone heroes is done in CSS (.hero-3d), not here:
        // react-babylonjs re-applies camera props on render, so camera offsets do not stick.
      }
    }
    apply()
    const late = window.setTimeout(apply, 1500) // after cameras attach their inputs
    const obs = engine.onResizeObservable.add(apply)
    const camObs = scene.onActiveCameraChanged.add(apply)
    return () => { clearTimeout(late); engine.onResizeObservable.remove(obs); scene.onActiveCameraChanged.remove(camObs) }
  }, [scene])
  return null
}
