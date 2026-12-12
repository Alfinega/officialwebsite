'use client'

// ─────────────────────────────────────────────────────────────────────────────
// Stage — runs one model scene inside the react-babylonjs <Scene> (CHG-2026-12-12-10)
//
// • Builds the scene imperatively with Kit (models.ts), adds a three-light studio
//   rig (sky fill, warm key, blue rim) and its own camera.
// • Frames the models automatically from their bounding box:
//     wide screens (aspect ≥ 1.25): models sit in the right ~45 % of the hero,
//       clear of the headline on the left;
//     portrait / square screens: models sit in the upper part of the hero,
//       above the bottom-aligned copy.
//   Because the camera is created here (not as a JSX prop), the screen offset
//   sticks; react-babylonjs never re-applies it.
// • Animation runs on real time, so 60 Hz and 120 Hz screens move at one speed.
// • Everything is disposed on unmount.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect } from 'react'
import { useScene } from 'react-babylonjs'
import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera'
import { Camera } from '@babylonjs/core/Cameras/camera'
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight'
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight'
import { Vector3, Color3 } from '@babylonjs/core/Maths/math'
import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Kit } from './kit'

export type View = {
  /** Camera yaw offset from straight-on (radians, negative = from the left). */
  yaw?: number
  /** Camera pitch: 0 = level, larger = looking down more. */
  pitch?: number
  /** Gentle side-to-side sway amplitude in radians (0 to disable). */
  sway?: number
  /** Continuous turntable speed in radians per second. */
  spin?: number
  /** Scale the framed size (>1 = bigger). */
  zoom?: number
  /** Wide screens: centre offset from the middle (fractions of width/height, +y up) and the box the models fit in. */
  wide?: { x?: number; y?: number; w?: number; h?: number }
  /** Portrait screens: where the models' centre sits (fraction from the top) and the height band they fill. */
  tall?: { at?: number; band?: number }
}
export type Built = { root: TransformNode; tick?: (t: number, dt: number) => void; view?: View }
export type Build = (k: Kit) => Built

export default function Stage({ build, compact }: { build: Build; compact?: boolean }) {
  const scene = useScene()

  useEffect(() => {
    if (!scene) return
    const k = new Kit(scene)

    const sky = new HemisphericLight('sky', new Vector3(0.1, 1, -0.4), scene)
    sky.intensity = 0.95
    sky.diffuse = Color3.FromHexString('#D6DEFF')
    sky.groundColor = Color3.FromHexString('#1A2040')
    sky.specular = Color3.Black()
    const key = new DirectionalLight('key', new Vector3(0.55, -0.75, 0.6), scene)
    key.intensity = 1.2
    key.diffuse = Color3.FromHexString('#FFF4E6')
    const rim = new DirectionalLight('rim', new Vector3(-0.5, -0.25, -1), scene)
    rim.intensity = 0.85
    rim.diffuse = Color3.FromHexString('#4F86FF')
    rim.specular = Color3.FromHexString('#4F86FF')

    let built: Built
    try { built = build(k) } catch (e) { console.error('[hero3d] build failed', e); k.dispose(); return }
    const root = built.root
    // compact: pages with long headlines (articles) keep the models small, top-right
    const v: View = compact ? { ...built.view, wide: { x: 0.37, y: 0.2, w: 0.2, h: 0.4 }, tall: { at: 0.2, band: 0.22 } } : (built.view ?? {})

    // Frame from the models' bounding box, measured once at rest (contact shadows excluded)
    root.computeWorldMatrix(true)
    const min = new Vector3(Infinity, Infinity, Infinity), max = new Vector3(-Infinity, -Infinity, -Infinity)
    for (const m of root.getChildMeshes()) {
      if (m.name === 'shadow') continue
      m.computeWorldMatrix(true)
      const bb = m.getBoundingInfo().boundingBox
      min.minimizeInPlace(bb.minimumWorld); max.maximizeInPlace(bb.maximumWorld)
    }
    const center = min.add(max).scale(0.5)
    const size = max.subtract(min)
    const zoom = v.zoom ?? 1
    // Half-extents as seen from the front; depth only pushes the camera back a little
    const Rx = Math.max(0.5, size.x / 2) / zoom, Ry = Math.max(0.5, size.y / 2) / zoom, Rz = size.z / 2

    const cam = new ArcRotateCamera('cam', -Math.PI / 2 + (v.yaw ?? -0.32), Math.PI / 2 - (v.pitch ?? 0.32), 10, center, scene)
    cam.minZ = 0.05
    cam.maxZ = 400
    cam.fovMode = Camera.FOVMODE_VERTICAL_FIXED
    cam.fov = 0.62
    scene.activeCamera = cam

    const engine = scene.getEngine()
    const layout = () => {
      const W = engine.getRenderWidth(), H = Math.max(1, engine.getRenderHeight())
      const aspect = W / H
      const tv = Math.tan(cam.fov / 2), th = tv * aspect
      let D: number, ox = 0, oy = 0
      if (aspect >= 1.25) {
        // Upper-right, clear of the bottom-left headline
        const f = { x: 0.31, y: 0.1, w: 0.34, h: 0.52, ...v.wide }
        D = Math.max(Rx / (f.w * th), Ry / (f.h * tv))
        ox = f.x * 2 * D * th
        oy = f.y * 2 * D * tv
      } else {
        // Upper part, above the bottom-aligned copy
        const f = { at: aspect < 0.8 ? 0.27 : 0.3, band: aspect < 0.8 ? 0.34 : 0.44, ...v.tall }
        D = Math.max(Rx / (0.8 * th), Ry / (f.band * tv))
        oy = (0.5 - f.at) * 2 * D * tv
      }
      D += Rz * 0.6
      cam.radius = D
      // targetScreenOffset shifts the scene in camera space: +x right, +y up
      cam.targetScreenOffset.set(ox, oy)
    }
    layout()
    const resizeObs = engine.onResizeObservable.add(layout)
    const late = window.setTimeout(layout, 400)

    let t = 0
    const baseYaw = root.rotation.y
    const tickObs = scene.onBeforeRenderObservable.add(() => {
      const dt = Math.min(engine.getDeltaTime(), 50) / 1000
      t += dt
      const intro = Math.min(1, t / 1.4)
      const ease = 1 - Math.pow(1 - intro, 3)
      root.scaling.setAll(0.9 + 0.1 * ease)
      root.rotation.y = baseYaw + (v.spin ? t * v.spin : Math.sin(t * 0.32) * (v.sway ?? 0.14))
      built.tick?.(t, dt)
    })

    return () => {
      clearTimeout(late)
      engine.onResizeObservable.remove(resizeObs)
      scene.onBeforeRenderObservable.remove(tickObs)
      root.dispose(false, false)
      k.dispose()
      sky.dispose(); key.dispose(); rim.dispose()
      if (scene.activeCamera === cam) scene.activeCamera = null
      cam.dispose()
    }
  }, [scene, build, compact])

  return null
}
