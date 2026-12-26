// ─────────────────────────────────────────────────────────────────────────────
// mount.ts — starts Babylon on a canvas and shows one hero scene (CHG-2026-12-26-01)
//
// Talks to @babylonjs/core directly and imports single modules, so the bundler ships
// only the parts of the engine these scenes use. Do not import from '@babylonjs/core'
// itself or add a wrapper that does (react-babylonjs pulled in the whole library).
//
//  • Sharpness: at most 1.5× device pixels on touch devices, 2× on desktops, and it
//    steps down by itself when the device cannot hold a smooth frame rate.
//  • Renders only while the hero is on screen and the tab is visible.
//  • onReady fires after the first complete frame, so the canvas never fades in empty.
// ─────────────────────────────────────────────────────────────────────────────

import { Engine } from '@babylonjs/core/Engines/engine'
import { Scene } from '@babylonjs/core/scene'
// StandardMaterial fetches these on first use; bundling them saves an extra round trip
import '@babylonjs/core/Shaders/default.vertex'
import '@babylonjs/core/Shaders/default.fragment'
import { Color4 } from '@babylonjs/core/Maths/math'
import type { SceneVariant } from './BabylonHero'
import { sceneFor } from './scenes'
import { stage } from './stage'

const SAMPLE_FRAMES = 45
const SLOW_FRAME_MS = 28 // under ~36 fps

export function mountHero(canvas: HTMLCanvasElement, variant: SceneVariant, compact: boolean | undefined, onReady: () => void): () => void {
  const engine = new Engine(canvas, true, { powerPreference: 'high-performance', audioEngine: false }, false)
  const touch = window.matchMedia('(pointer: coarse)').matches
  let ratio = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2)
  engine.setHardwareScalingLevel(1 / ratio)

  const scene = new Scene(engine)
  scene.clearColor = new Color4(0, 0, 0, 0)
  scene.skipPointerMovePicking = true

  let unstage: () => void
  try { unstage = stage(scene, sceneFor(variant), compact) } catch (e) { scene.dispose(); engine.dispose(); throw e }

  // Lower the resolution (never below 1× or 0.75× on slow phones) when frames run long
  let frames = 0, spent = 0
  const tune = () => {
    const ms = engine.getDeltaTime()
    if (ms > 250) return // came back from a pause
    spent += ms
    if (++frames < SAMPLE_FRAMES) return
    const floor = touch ? 0.75 : 1
    if (spent / frames > SLOW_FRAME_MS && ratio > floor) {
      ratio = Math.max(floor, ratio * 0.75)
      engine.setHardwareScalingLevel(1 / ratio)
    }
    frames = spent = 0
  }

  let ready = false, disposed = false, onScreen = true, running = false
  const frame = () => { scene.render(); tune() }
  const update = () => {
    const want = ready && onScreen && !document.hidden
    if (want === running) return
    running = want
    if (want) engine.runRenderLoop(frame)
    else engine.stopRenderLoop(frame)
  }

  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update() })
  io.observe(canvas)
  document.addEventListener('visibilitychange', update)
  const ro = new ResizeObserver(() => { engine.resize(); if (ready && !running) scene.render() })
  ro.observe(canvas)

  // Shaders compile in the background; the first frame is drawn only when all are ready
  scene.executeWhenReady(() => {
    if (disposed) return
    ready = true
    scene.render()
    update()
    onReady()
  }, true)

  return () => {
    disposed = true
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', update)
    engine.stopRenderLoop()
    unstage()
    scene.dispose()
    engine.dispose()
  }
}
