// ─────────────────────────────────────────────────────────────────────────────
// kit.ts — tiny modelling toolkit for the hero scenes (CHG-2026-12-12-10)
//
// Every hero object (laptops, phones, cameras, houses, shields…) is modelled in
// code from Babylon primitives, lathes and extruded outlines, and its screens and
// labels are painted onto canvas textures. No model files are downloaded, so a
// scene costs a few KB of JS instead of hundreds of KB of glTF, and every model
// uses the brand palette.
//
// Conventions: units are roughly "1 = 10 cm". Models face the camera along −Z
// (the camera sits at −Z looking +Z), +Y is up, origin at the base centre.
// ─────────────────────────────────────────────────────────────────────────────

import type { Scene } from '@babylonjs/core/scene'
import { Vector3, Vector2, Color3 } from '@babylonjs/core/Maths/math'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial'
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { CreateBox } from '@babylonjs/core/Meshes/Builders/boxBuilder'
import { CreateCylinder } from '@babylonjs/core/Meshes/Builders/cylinderBuilder'
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder'
import { CreateTorus } from '@babylonjs/core/Meshes/Builders/torusBuilder'
import { CreatePlane } from '@babylonjs/core/Meshes/Builders/planeBuilder'
import { CreateDisc } from '@babylonjs/core/Meshes/Builders/discBuilder'
import { CreateLathe } from '@babylonjs/core/Meshes/Builders/latheBuilder'
import { CreateTube } from '@babylonjs/core/Meshes/Builders/tubeBuilder'
import { ExtrudePolygon } from '@babylonjs/core/Meshes/Builders/polygonBuilder'
import earcut from 'earcut'

export type V3 = [number, number, number]
type P2 = [number, number]

export const C = {
  graphite: '#2A3044', ink: '#141722', steel: '#8E97AD', silver: '#C9CFDC', white: '#ECEFF6', paper: '#F4F1EA',
  blue: '#2C6FED', blueBright: '#5B8CFF', navy: '#16224A', gold: '#D4A843', red: '#E5484D', green: '#2FBF71',
  teal: '#22B8A6', purple: '#8B7CF6', orange: '#F08A3C', pink: '#E8527E', wood: '#7A5236', woodLight: '#A57A52',
  glass: '#9CC2FF', leaf: '#2E8B57', leafDark: '#1F6B43', grass: '#3E7B4A', water: '#3AA0E8', concrete: '#B9B5AD',
}

export type MatOpts = { emissive?: number; alpha?: number; spec?: number; gloss?: number; backface?: boolean }

export class Kit {
  readonly scene: Scene
  private mats = new Map<string, StandardMaterial>()
  private textures: BaseTexture[] = []
  private images = new Map<string, Texture>()
  private extraMats: StandardMaterial[] = []
  constructor(scene: Scene) { this.scene = scene }

  // ── nodes & transforms ────────────────────────────────────────────────────
  node(name: string, parent?: TransformNode | null, pos?: V3, rot?: V3, scale?: number) {
    const n = new TransformNode(name, this.scene)
    if (parent) n.parent = parent
    place(n, pos, rot, scale)
    return n
  }

  // ── materials ─────────────────────────────────────────────────────────────
  mat(hex: string, o: MatOpts = {}) {
    const key = `${hex}|${o.emissive ?? 0}|${o.alpha ?? 1}|${o.spec ?? 0.25}|${o.gloss ?? 32}|${o.backface ? 1 : 0}`
    let m = this.mats.get(key)
    if (!m) {
      m = new StandardMaterial(`m${this.mats.size}`, this.scene)
      const c = Color3.FromHexString(hex)
      m.diffuseColor = c
      m.specularColor = new Color3(o.spec ?? 0.25, o.spec ?? 0.25, o.spec ?? 0.25)
      m.specularPower = o.gloss ?? 32
      if (o.emissive) m.emissiveColor = c.scale(o.emissive)
      if (o.alpha !== undefined && o.alpha < 1) m.alpha = o.alpha
      if (o.backface) m.backFaceCulling = false
      this.mats.set(key, m)
    }
    return m
  }

  /** Self-lit material showing a texture at its true colours (screens, labels, prints). */
  screen(tex: BaseTexture, o: { lit?: boolean; alpha?: boolean } = {}) {
    const m = new StandardMaterial(`scr${this.extraMats.length}`, this.scene)
    if (o.lit) {
      m.diffuseTexture = tex
      m.specularColor = new Color3(0.08, 0.08, 0.08)
    } else {
      m.emissiveTexture = tex
      m.diffuseColor = Color3.Black()
      m.specularColor = new Color3(0.15, 0.15, 0.15)
      m.disableLighting = true
    }
    if (o.alpha) { tex.hasAlpha = true; if (o.lit) m.useAlphaFromDiffuseTexture = true; else m.opacityTexture = tex }
    this.extraMats.push(m)
    return m
  }

  // ── textures ──────────────────────────────────────────────────────────────
  canvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, alpha = false) {
    const t = new DynamicTexture(`dt${this.textures.length}`, { width: w, height: h }, this.scene, true)
    t.hasAlpha = alpha
    const ctx = t.getContext() as unknown as CanvasRenderingContext2D
    if (alpha) ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h)
    t.update()
    t.anisotropicFilteringLevel = 4
    this.textures.push(t)
    return t
  }
  /** Image texture, loaded on first use and shared after that. */
  image(url: string) {
    const hit = this.images.get(url)
    if (hit) return hit
    const t = new Texture(url, this.scene, false, true, Texture.TRILINEAR_SAMPLINGMODE)
    this.images.set(url, t)
    this.textures.push(t)
    return t
  }

  // ── primitives (all return meshes parented and placed) ─────────────────────
  box(w: number, h: number, d: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3) {
    return this.fin(CreateBox('b', { width: w, height: h, depth: d }, this.scene), m, parent, pos, rot)
  }
  cyl(h: number, dTop: number, dBottom: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, tess = 32) {
    return this.fin(CreateCylinder('c', { height: h, diameterTop: dTop, diameterBottom: dBottom, tessellation: tess }, this.scene), m, parent, pos, rot)
  }
  sphere(d: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, segs = 20, scale?: V3) {
    const s = this.fin(CreateSphere('s', { diameter: d, segments: segs }, this.scene), m, parent, pos)
    if (scale) s.scaling.set(...scale)
    return s
  }
  torus(d: number, thick: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, tess = 40) {
    return this.fin(CreateTorus('t', { diameter: d, thickness: thick, tessellation: tess }, this.scene), m, parent, pos, rot)
  }
  /** Flat panel facing −Z (towards the camera). */
  plane(w: number, h: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, doubleSided = false) {
    return this.fin(CreatePlane('p', { width: w, height: h, sideOrientation: doubleSided ? Mesh.DOUBLESIDE : Mesh.FRONTSIDE }, this.scene), m, parent, pos, rot)
  }
  disc(r: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, tess = 40) {
    return this.fin(CreateDisc('d', { radius: r, tessellation: tess }, this.scene), m, parent, pos, rot)
  }
  /** Solid of revolution around Y from a [radius, height] profile (bottom → top). */
  lathe(profile: P2[], m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, tess = 40) {
    const shape = profile.map(([x, y]) => new Vector3(x, y, 0))
    return this.fin(CreateLathe('l', { shape, tessellation: tess, sideOrientation: Mesh.DOUBLESIDE }, this.scene), m, parent, pos, rot)
  }
  tube(points: V3[], radius: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, tess = 12) {
    const path = points.map(p => new Vector3(...p))
    return this.fin(CreateTube('tb', { path, radius, tessellation: tess, cap: Mesh.CAP_ALL }, this.scene), m, parent, pos, rot)
  }
  /**
   * Extrude a 2D outline (x right, y up) by `depth` towards +Z, centred on z = 0,
   * so its front face looks at the camera. Holes are optional outlines.
   */
  extrude(outline: P2[], depth: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3, holes?: P2[][]) {
    const mesh = ExtrudePolygon('x', {
      shape: outline.map(([x, y]) => new Vector3(x, 0, y)),
      holes: holes?.map(h => h.map(([x, y]) => new Vector3(x, 0, y))),
      depth,
      sideOrientation: Mesh.DOUBLESIDE,
    }, this.scene, earcut)
    // Shape lies in XZ, extruded down −Y. Stand it up: (x, 0, z) → (x, z, 0), depth → +Z.
    mesh.rotation.x = -Math.PI / 2
    mesh.bakeCurrentTransformIntoVertices()
    mesh.position.z = 0
    const b = mesh.getBoundingInfo().boundingBox
    const zc = (b.minimum.z + b.maximum.z) / 2
    mesh.setPivotPoint(Vector3.Zero())
    mesh.position.z -= zc
    mesh.bakeCurrentTransformIntoVertices()
    return this.fin(mesh, m, parent, pos, rot)
  }
  /** Rounded rectangle slab, centred, front face towards −Z. */
  slab(w: number, h: number, d: number, r: number, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3) {
    return this.extrude(rrect(w, h, r), d, m, parent, pos, rot)
  }

  /** Soft contact shadow on the floor, grounds a model without real shadow maps. */
  shadow(w: number, d: number, parent?: TransformNode | null, pos?: V3, strength = 0.55) {
    const t = this.canvas(128, 128, (ctx, W, H) => {
      const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W / 2)
      g.addColorStop(0, `rgba(0,0,0,${strength})`); g.addColorStop(0.6, `rgba(0,0,0,${strength * 0.35})`); g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    }, true)
    const m = this.screen(t, { alpha: true })
    const p = this.plane(w, d, m, parent, pos ?? [0, 0.002, 0], [Math.PI / 2, 0, 0])
    p.name = 'shadow' // excluded from camera framing
    p.isPickable = false
    return p
  }

  private fin<T extends Mesh>(mesh: T, m: StandardMaterial, parent?: TransformNode | null, pos?: V3, rot?: V3) {
    mesh.material = m
    mesh.isPickable = false
    if (parent) mesh.parent = parent
    place(mesh, pos, rot)
    return mesh
  }

  dispose() {
    this.textures.forEach(t => t.dispose())
    this.mats.forEach(m => m.dispose())
    this.extraMats.forEach(m => m.dispose())
  }
}

function place(n: TransformNode, pos?: V3, rot?: V3, scale?: number) {
  if (pos) n.position.set(...pos)
  if (rot) n.rotation.set(...rot)
  if (scale !== undefined) n.scaling.setAll(scale)
}

// ── outlines ────────────────────────────────────────────────────────────────
export function rrect(w: number, h: number, r: number, seg = 6): P2[] {
  const hw = w / 2, hh = h / 2
  r = Math.min(r, hw, hh)
  const out: P2[] = []
  const corners: [number, number, number][] = [[hw - r, -hh + r, -Math.PI / 2], [hw - r, hh - r, 0], [-hw + r, hh - r, Math.PI / 2], [-hw + r, -hh + r, Math.PI]]
  for (const [cx, cy, a0] of corners) for (let i = 0; i <= seg; i++) {
    const a = a0 + (i / seg) * (Math.PI / 2)
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  return out
}
export function circle(r: number, cx = 0, cy = 0, seg = 24): P2[] {
  return Array.from({ length: seg }, (_, i) => { const a = (i / seg) * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as P2 })
}
export function arc(r: number, a0: number, a1: number, seg = 24, y = 0): V3[] {
  return Array.from({ length: seg + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / seg; return [Math.cos(a) * r, Math.sin(a) * r + y, 0] as V3 })
}

// ── canvas painting helpers ─────────────────────────────────────────────────
export function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill?: string) {
  ctx.beginPath()
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
}
export function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, color: string, weight = 700, align: CanvasTextAlign = 'left') {
  ctx.font = `${weight} ${size}px "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'
  ctx.fillText(s, x, y)
}
export function bars(ctx: CanvasRenderingContext2D, x: number, y: number, widths: number[], h: number, gap: number, color: string) {
  widths.forEach((w, i) => rr(ctx, x, y + i * (h + gap), w, h, h / 2, color))
}

export { Vector2, Vector3, Color3, Mesh, TransformNode }
