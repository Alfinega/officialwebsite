// ─────────────────────────────────────────────────────────────────────────────
// models.ts — recognisable objects for the hero scenes (CHG-2026-12-12-10)
// Each builder returns a node (origin at the base centre, front towards −Z)
// plus handles to the moving parts that the scenes animate.
// ─────────────────────────────────────────────────────────────────────────────

import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import { Kit, C, rrect, circle, arc, type V3 } from './kit'
import * as P from './screens'

type Parent = TransformNode | null | undefined
const PI = Math.PI

const metal = (k: Kit) => k.mat(C.silver, { spec: 0.6, gloss: 64 })
const dark = (k: Kit) => k.mat(C.graphite, { spec: 0.35, gloss: 48 })
const ink = (k: Kit) => k.mat(C.ink, { spec: 0.2 })

function screenTex(k: Kit, painter: P.Painter, w = 1024, h = 640) { return k.canvas(w, h, painter) }

// ── Devices ────────────────────────────────────────────────────────────────
export function laptop(k: Kit, parent: Parent, o: { screen?: BaseTexture; pos?: V3; rot?: V3; open?: number } = {}) {
  const n = k.node('laptop', parent, o.pos, o.rot)
  k.slab(3.2, 2.2, 0.12, 0.14, metal(k), n, [0, 0.06, 0], [PI / 2, 0, 0])
  k.plane(3.0, 2.0, k.screen(k.canvas(1024, 680, P.keyboard), { lit: true }), n, [0, 0.122, 0], [PI / 2, 0, 0])
  const hinge = k.node('hinge', n, [0, 0.12, 1.08], [o.open ?? 0.26, 0, 0])
  k.slab(3.2, 2.1, 0.08, 0.12, metal(k), hinge, [0, 1.05, 0.02])
  k.plane(3.12, 2.02, ink(k), hinge, [0, 1.05, -0.022])
  const scr = k.plane(2.92, 1.83, k.screen(o.screen ?? screenTex(k, P.website())), hinge, [0, 1.08, -0.025])
  k.shadow(4.4, 3.2, n, [0, 0.003, 0.1])
  return { node: n, screen: scr, hinge }
}

export function phone(k: Kit, parent: Parent, o: { screen?: BaseTexture; pos?: V3; rot?: V3; color?: string; scale?: number } = {}) {
  const n = k.node('phone', parent, o.pos, o.rot, o.scale)
  k.slab(1.0, 2.05, 0.1, 0.16, k.mat(o.color ?? C.graphite, { spec: 0.5, gloss: 64 }), n, [0, 1.025, 0])
  k.slab(0.94, 1.99, 0.02, 0.13, ink(k), n, [0, 1.025, -0.05])
  const scr = k.plane(0.88, 1.9, k.screen(o.screen ?? k.canvas(540, 1080, P.appScreen())), n, [0, 1.025, -0.062])
  k.slab(0.26, 0.06, 0.01, 0.03, ink(k), n, [0, 1.92, -0.064])
  return { node: n, screen: scr }
}

export function tablet(k: Kit, parent: Parent, o: { screen?: BaseTexture; pos?: V3; rot?: V3 } = {}) {
  const n = k.node('tablet', parent, o.pos, o.rot)
  k.slab(2.6, 1.8, 0.09, 0.14, metal(k), n, [0, 0.9, 0])
  k.slab(2.52, 1.72, 0.02, 0.11, ink(k), n, [0, 0.9, -0.045])
  const scr = k.plane(2.36, 1.56, k.screen(o.screen ?? k.canvas(1024, 680, P.dashboard())), n, [0, 0.9, -0.057])
  return { node: n, screen: scr }
}

export function monitor(k: Kit, parent: Parent, o: { screen?: BaseTexture; pos?: V3; rot?: V3 } = {}) {
  const n = k.node('monitor', parent, o.pos, o.rot)
  k.slab(1.4, 0.9, 0.06, 0.2, metal(k), n, [0, 0.03, 0.2], [PI / 2, 0, 0])
  k.box(0.22, 1.4, 0.1, metal(k), n, [0, 0.72, 0.32], [-0.08, 0, 0])
  k.slab(4.0, 2.45, 0.12, 0.08, dark(k), n, [0, 1.95, 0.22])
  const scr = k.plane(3.86, 2.3, k.screen(o.screen ?? screenTex(k, P.website())), n, [0, 1.97, 0.155])
  k.shadow(2.6, 1.6, n, [0, 0.003, 0.25])
  return { node: n, screen: scr }
}

export function browserWindow(k: Kit, parent: Parent, tex: BaseTexture, w: number, h: number, pos?: V3, rot?: V3) {
  const n = k.node('window', parent, pos, rot)
  k.slab(w + 0.1, h + 0.3, 0.05, 0.08, k.mat('#151B30', { spec: 0.3 }), n, [0, 0, 0])
  const dots = ['#FF5F57', '#FEBC2E', '#28C840']
  dots.forEach((c, i) => k.disc(0.045, k.mat(c, { emissive: 0.6 }), n, [-w / 2 + 0.12 + i * 0.13, h / 2 + 0.06, -0.027], undefined, 16))
  const screen = k.plane(w, h, k.screen(tex), n, [0, -0.08, -0.027])
  return { node: n, screen }
}

// ── Cameras & streaming ────────────────────────────────────────────────────
export function dslr(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; scale?: number } = {}) {
  const n = k.node('dslr', parent, o.pos, o.rot, o.scale)
  const body = dark(k), rubber = k.mat('#0C0E14', { spec: 0.05 })
  k.slab(1.5, 0.95, 0.6, 0.14, body, n, [0, 0.5, 0])
  k.slab(0.4, 0.98, 0.78, 0.16, rubber, n, [-0.6, 0.5, -0.07])
  k.extrude([[-0.36, 0], [0.36, 0], [0.24, 0.3], [-0.24, 0.3]], 0.5, body, n, [0.05, 0.96, 0.02])
  k.box(0.26, 0.05, 0.3, ink(k), n, [0.05, 1.28, 0.02])
  k.cyl(0.07, 0.22, 0.22, metal(k), n, [-0.62, 1.01, -0.1])
  k.cyl(0.1, 0.32, 0.32, ink(k), n, [0.5, 1.03, 0.05])
  const lens = k.node('lens', n, [0.05, 0.48, -0.3], [PI / 2, 0, 0])
  k.cyl(0.32, 0.8, 0.8, ink(k), lens, [0, 0.16, 0])
  k.cyl(0.26, 0.86, 0.86, rubber, lens, [0, 0.44, 0], undefined, 40)
  k.cyl(0.2, 0.82, 0.8, ink(k), lens, [0, 0.66, 0])
  k.torus(0.79, 0.025, k.mat(C.red, { emissive: 0.3 }), lens, [0, 0.56, 0])
  k.disc(0.32, k.mat('#0A1A3A', { spec: 1, gloss: 128, emissive: 0.15 }), n, [0.05, 0.48, -1.07])
  k.disc(0.12, k.mat('#5B8CFF', { emissive: 0.5, alpha: 0.5 }), n, [0.12, 0.55, -1.072])
  k.shadow(2.2, 2.2, n, [0, 0.003, -0.3])
  return { node: n }
}

export function tripod(k: Kit, parent: Parent, height: number, pos?: V3) {
  const n = k.node('tripod', parent, pos)
  const m = dark(k)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * PI * 2 + PI / 6
    k.tube([[0, height, 0], [Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95]], 0.045, m, n)
  }
  k.cyl(height * 0.5, 0.09, 0.09, metal(k), n, [0, height * 0.75, 0])
  k.box(0.4, 0.18, 0.4, m, n, [0, height + 0.06, 0])
  k.shadow(2.4, 2.4, n)
  return n
}

export function videoCamera(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3 } = {}) {
  const n = k.node('camcorder', parent, o.pos, o.rot)
  const body = dark(k)
  k.slab(0.75, 0.8, 1.7, 0.14, body, n, [0, 0.4, 0])
  k.tube([[0, 0.8, 0.55], [0, 1.08, 0.45], [0, 1.08, -0.45], [0, 0.8, -0.55]], 0.05, ink(k), n)
  const lens = k.node('lens', n, [0, 0.42, -0.85], [PI / 2, 0, 0])
  k.cyl(0.5, 0.55, 0.55, ink(k), lens, [0, 0.25, 0])
  k.lathe([[0.27, 0], [0.34, 0.2], [0.42, 0.34], [0.4, 0.36], [0.26, 0.04]], ink(k), lens, [0, 0.48, 0])
  k.disc(0.24, k.mat('#0A1A3A', { spec: 1, gloss: 128, emissive: 0.15 }), n, [0, 0.42, -1.36])
  k.box(0.36, 0.32, 0.42, ink(k), n, [0, 0.6, 1.0])
  const lcd = k.node('lcd', n, [0.4, 0.45, -0.3], [0, -0.9, 0])
  k.slab(0.06, 0.48, 0.62, 0.04, ink(k), lcd, [0, 0, 0.31], [0, PI / 2, 0])
  k.plane(0.56, 0.42, k.screen(k.canvas(512, 384, P.liveStream)), lcd, [-0.035, 0, 0.31], [0, -PI / 2, 0])
  const rec = k.sphere(0.09, k.mat(C.red, { emissive: 1 }), n, [-0.25, 0.83, -0.6], 12)
  return { node: n, rec }
}

export function liveSignal(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('signal', parent, pos, undefined, scale)
  const m = k.mat(C.red, { emissive: 0.9 })
  k.sphere(0.16, m, n, [0, 0, 0], 12)
  const arcs = [0.32, 0.56, 0.8].map(r => k.tube(arc(r, PI * 0.22, PI * 0.78, 16), 0.04, m, n))
  return { node: n, arcs }
}

export function badgePlane(k: Kit, parent: Parent, painter: P.Painter, w: number, h: number, pos?: V3, rot?: V3, px = 512) {
  return k.plane(w, h, k.screen(k.canvas(px, Math.round((px * h) / w), painter, true), { alpha: true }), parent, pos, rot, true)
}

export function softbox(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('softbox', parent, pos, rot)
  tripod(k, n, 2.4)
  const head = k.node('head', n, [0, 2.7, 0], [0.25, 0, 0])
  k.extrude([[-0.7, -0.5], [0.7, -0.5], [0.7, 0.5], [-0.7, 0.5]], 0.04, k.mat('#FFF6E0', { emissive: 0.95 }), head, [0, 0, -0.32])
  k.cyl(0.6, 1.0, 0.3, dark(k), head, [0, 0, 0], [PI / 2, 0, 0], 4).rotation.y = PI / 4
  return n
}

// ── SEO & marketing ────────────────────────────────────────────────────────
export function magnifier(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; scale?: number } = {}) {
  const n = k.node('magnifier', parent, o.pos, o.rot, o.scale)
  k.torus(1.3, 0.14, k.mat(C.blue, { spec: 0.6, gloss: 64 }), n, [0, 0, 0], [PI / 2, 0, 0], 48)
  k.disc(0.62, k.mat(C.glass, { alpha: 0.18, spec: 1, gloss: 128 }), n, [0, 0, 0], undefined, 40)
  const h = k.node('handle', n, [0.86, -0.86, 0], [0, 0, PI / 4])
  k.cyl(0.2, 0.2, 0.2, metal(k), h, [0, 0.3, 0])
  k.cyl(1.2, 0.22, 0.26, dark(k), h, [0, -0.38, 0])
  return { node: n }
}

export function barChart(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; values?: number[] } = {}) {
  const n = k.node('chart', parent, o.pos, o.rot)
  const vals = o.values ?? [0.6, 1.0, 1.5, 2.2]
  k.slab(3.0, 1.2, 0.1, 0.1, dark(k), n, [0, 0.05, 0], [PI / 2, 0, 0])
  const bars = vals.map((v, i) => {
    const b = k.box(0.42, 1, 0.42, k.mat(i === vals.length - 1 ? C.green : C.blue, { spec: 0.4 }), n, [-1.05 + i * 0.7, 0.1, 0])
    b.scaling.y = v; b.position.y = 0.1 + v / 2
    return { mesh: b, v }
  })
  const pts: V3[] = vals.map((v, i) => [-1.05 + i * 0.7, 0.1 + v + 0.35, -0.3])
  k.tube(pts, 0.05, k.mat(C.gold, { emissive: 0.4 }), n)
  const last = pts[pts.length - 1], prev = pts[pts.length - 2]
  const ang = Math.atan2(last[1] - prev[1], last[0] - prev[0])
  k.extrude([[0.22, 0], [-0.12, 0.17], [-0.12, -0.17]], 0.08, k.mat(C.gold, { emissive: 0.4 }), n, [last[0] + 0.05, last[1] + 0.05, -0.3], [0, 0, ang])
  k.shadow(4, 2, n)
  return { node: n, bars }
}

export function mapPin(k: Kit, parent: Parent, o: { pos?: V3; color?: string; scale?: number } = {}) {
  const n = k.node('pin', parent, o.pos, undefined, o.scale)
  k.lathe([[0, 0], [0.06, 0.1], [0.2, 0.34], [0.32, 0.6], [0.37, 0.8], [0.33, 1.0], [0.2, 1.13], [0, 1.17]], k.mat(o.color ?? C.red, { spec: 0.5, gloss: 64 }), n)
  k.sphere(0.24, k.mat(C.white, { emissive: 0.2 }), n, [0, 0.8, -0.27], 16, [1, 1, 0.4])
  k.shadow(0.9, 0.9, n, [0, 0.003, 0], 0.6)
  return { node: n }
}

export function megaphone(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3 } = {}) {
  const n = k.node('megaphone', parent, o.pos, o.rot)
  const body = k.node('body', n, [0, 0.9, 0], [0, 0, -PI / 2])
  k.lathe([[0.2, -0.3], [0.22, 0.1], [0.3, 0.35], [0.72, 1.35], [0.78, 1.42]], k.mat(C.white, { spec: 0.4 }), body)
  k.torus(1.54, 0.08, k.mat(C.red, { spec: 0.4 }), body, [0, 1.42, 0])
  k.cyl(0.3, 0.42, 0.42, k.mat(C.red, { spec: 0.4 }), body, [0, -0.38, 0])
  k.box(0.22, 0.75, 0.24, dark(k), n, [-0.05, 0.42, 0], [0, 0, 0.15])
  k.shadow(2.4, 1.6, n)
  return { node: n }
}

export function gaugeModel(k: Kit, parent: Parent, pos?: V3, size = 2.2) {
  const n = k.node('gauge', parent, pos)
  k.cyl(0.25, size * 1.02, size * 1.02, dark(k), n, [0, 0, 0.13], [PI / 2, 0, 0], 48)
  k.torus(size * 0.98, 0.08, metal(k), n, [0, 0, 0], [PI / 2, 0, 0], 48)
  k.plane(size * 0.96, size * 0.96, k.screen(k.canvas(512, 512, P.gauge, true), { alpha: true }), n, [0, 0, -0.01])
  const needle = k.node('needle', n, [0, -0.08 * size * 0.96, -0.04])
  k.extrude([[0, -0.05], [size * 0.36, 0], [0, 0.05], [-0.08, 0]], 0.03, k.mat(C.white, { emissive: 0.6 }), needle)
  k.cyl(0.06, 0.16, 0.16, metal(k), needle, [0, 0, -0.02], [PI / 2, 0, 0])
  return { node: n, needle }
}

// ── Branding ───────────────────────────────────────────────────────────────
export function swatchFan(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; colors?: string[] } = {}) {
  const n = k.node('swatches', parent, o.pos, o.rot)
  const cols = o.colors ?? [C.navy, C.blue, C.teal, C.gold, C.orange, C.pink]
  const white = k.mat('#F4F5FA', { spec: 0.1 })
  const cards = cols.map((c, i) => {
    const pivot = k.node('sw', n, [0, 0, i * 0.035])
    k.slab(0.56, 2.1, 0.025, 0.07, k.mat(c, { spec: 0.15 }), pivot, [0, 1.0, 0])
    k.plane(0.5, 0.42, white, pivot, [0, 0.3, -0.014])
    return pivot
  })
  k.cyl(0.3, 0.1, 0.1, metal(k), n, [0, 0.1, 0.1], [PI / 2, 0, 0])
  return { node: n, cards }
}

export function businessCards(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3 } = {}) {
  const n = k.node('cards', parent, o.pos, o.rot)
  const white = k.mat('#F7F8FB', { spec: 0.1 }), navy = k.mat(C.navy, { spec: 0.1 })
  for (let i = 0; i < 4; i++) k.slab(1.8, 1.04, 0.02, 0.04, i % 2 ? navy : white, n, [i * 0.02, 0.012 + i * 0.022, i * 0.015], [PI / 2, i * 0.07, 0])
  k.plane(1.76, 1.0, k.screen(k.canvas(700, 400, P.businessCard({ dark: true })), { lit: true }), n, [0.06, 0.103, 0.045], [PI / 2, 0.21, 0])
  const up = k.node('upright', n, [0.1, 0, 0.55], [-0.22, 0.12, 0])
  k.slab(1.8, 1.04, 0.02, 0.04, white, up, [0, 0.52, 0])
  k.plane(1.76, 1.0, k.screen(k.canvas(700, 400, P.businessCard()), { lit: true }), up, [0, 0.52, -0.012])
  k.shadow(2.6, 2, n)
  return { node: n }
}

export function pencil(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; color?: string; length?: number } = {}) {
  const n = k.node('pencil', parent, o.pos, o.rot)
  const L = o.length ?? 2.4
  k.cyl(L, 0.16, 0.16, k.mat(o.color ?? C.gold, { spec: 0.3 }), n, [0, L / 2, 0], undefined, 6)
  k.cyl(0.32, 0.03, 0.16, k.mat(C.woodLight, { spec: 0.05 }), n, [0, -0.16, 0], undefined, 6)
  k.cyl(0.08, 0.0, 0.035, ink(k), n, [0, -0.36, 0], undefined, 8)
  k.cyl(0.14, 0.17, 0.17, metal(k), n, [0, L + 0.07, 0])
  k.cyl(0.14, 0.16, 0.16, k.mat(C.pink, { spec: 0.1 }), n, [0, L + 0.2, 0])
  return { node: n }
}

export function penPath(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('pen', parent, pos, undefined, scale)
  const curve: V3[] = []
  const p0 = [-1.2, -0.4], c0 = [-0.6, 0.9], c1 = [0.6, -0.9], p1 = [1.2, 0.4]
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t
    curve.push([u * u * u * p0[0] + 3 * u * u * t * c0[0] + 3 * u * t * t * c1[0] + t * t * t * p1[0], u * u * u * p0[1] + 3 * u * u * t * c0[1] + 3 * u * t * t * c1[1] + t * t * t * p1[1], 0])
  }
  k.tube(curve, 0.035, k.mat(C.blueBright, { emissive: 0.6 }), n)
  const thin = k.mat(C.steel, { emissive: 0.4 })
  ;[[p0, c0], [p1, c1]].forEach(([a, b]) => {
    k.tube([[a[0], a[1], 0], [b[0], b[1], 0]], 0.012, thin, n)
    k.sphere(0.12, k.mat(C.white, { emissive: 0.5 }), n, [b[0], b[1], 0], 12)
    k.box(0.16, 0.16, 0.16, k.mat(C.white, { emissive: 0.7 }), n, [a[0], a[1], 0])
  })
  return { node: n }
}

// ── Media ──────────────────────────────────────────────────────────────────
export function clapper(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3 } = {}) {
  const n = k.node('clapper', parent, o.pos, o.rot)
  const board = k.mat('#15161C', { spec: 0.2 })
  k.box(1.9, 1.4, 0.1, board, n, [0, 0.7, 0])
  k.plane(1.84, 1.34, k.screen(k.canvas(800, 580, P.clapperFront), { lit: true }), n, [0, 0.7, -0.052])
  const stripe = k.screen(k.canvas(700, 90, P.stripes), { lit: true })
  k.box(1.9, 0.24, 0.1, board, n, [0, 1.52, 0])
  k.plane(1.9, 0.24, stripe, n, [0, 1.52, -0.052])
  const arm = k.node('arm', n, [-0.95, 1.66, 0], [0, 0, 0.4])
  k.box(1.9, 0.24, 0.1, board, arm, [0.95, 0.12, 0])
  k.plane(1.9, 0.24, stripe, arm, [0.95, 0.12, -0.052])
  k.cyl(0.14, 0.08, 0.08, metal(k), n, [-0.95, 1.65, -0.06], [PI / 2, 0, 0])
  k.shadow(2.4, 1.2, n)
  return { node: n, arm }
}

export function filmReel(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; size?: number } = {}) {
  const n = k.node('reel', parent, o.pos, o.rot)
  const spin = k.node('spin', n)
  const s = o.size ?? 2
  const flange = k.mat(C.steel, { spec: 0.7, gloss: 64 })
  k.cyl(0.05, s, s, flange, spin, [0, 0, -0.18], [PI / 2, 0, 0], 48)
  k.cyl(0.05, s, s, flange, spin, [0, 0, 0.18], [PI / 2, 0, 0], 48)
  k.cyl(0.32, s * 0.72, s * 0.72, k.mat('#1A1410', { spec: 0.4 }), spin, [0, 0, 0], [PI / 2, 0, 0], 48)
  const hole = ink(k)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * PI * 2
    k.cyl(0.07, s * 0.24, s * 0.24, hole, spin, [Math.cos(a) * s * 0.29, Math.sin(a) * s * 0.29, -0.2], [PI / 2, 0, 0], 24)
  }
  k.cyl(0.46, s * 0.12, s * 0.12, metal(k), spin, [0, 0, 0], [PI / 2, 0, 0], 6)
  return { node: n, spin }
}

// ── Architecture ───────────────────────────────────────────────────────────
export function villa(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3 } = {}) {
  const n = k.node('villa', parent, o.pos, o.rot)
  const white = k.mat('#EDEBE6', { spec: 0.1 }), clad = k.mat('#4A3426', { spec: 0.1 }), conc = k.mat(C.concrete, { spec: 0.05 })
  const glassLit = k.mat('#FFC979', { emissive: 0.75, spec: 0.8, gloss: 128 })
  const glass = k.mat('#2A4B7C', { spec: 0.9, gloss: 128, emissive: 0.15 })
  k.slab(5.2, 3.8, 0.16, 0.12, conc, n, [0, 0.08, 0], [PI / 2, 0, 0])
  k.box(5.0, 0.02, 3.6, k.mat(C.grass, { spec: 0.02 }), n, [0, 0.17, 0])
  k.box(1.8, 0.04, 2.6, conc, n, [1.45, 0.19, -0.1])
  const pool = k.box(1.3, 0.02, 1.0, k.mat(C.water, { emissive: 0.35, spec: 1, gloss: 128 }), n, [1.45, 0.215, -0.6])
  // ground floor (white box, glazed front with warm light)
  k.box(2.8, 0.9, 1.7, white, n, [-0.6, 0.63, 0.35])
  k.box(2.5, 0.66, 0.02, glassLit, n, [-0.65, 0.6, -0.51])
  k.box(0.03, 0.66, 0.03, white, n, [-1.3, 0.6, -0.52]); k.box(0.03, 0.66, 0.03, white, n, [0.0, 0.6, -0.52])
  // cantilevered upper floor in timber cladding
  k.box(2.6, 0.82, 1.5, clad, n, [0.15, 1.49, 0.25])
  k.box(2.2, 0.5, 0.02, glass, n, [0.25, 1.5, -0.51])
  k.box(2.9, 0.07, 1.8, white, n, [0.15, 1.94, 0.25])
  k.box(3.1, 0.06, 2.0, white, n, [-0.6, 1.09, 0.35])
  // side wall + fins
  k.box(0.12, 1.0, 1.9, conc, n, [-2.1, 0.67, 0.3])
  for (let i = 0; i < 5; i++) k.box(0.04, 0.82, 0.12, white, n, [1.0 + i * 0.12, 1.49, -0.52])
  // trees
  ;[[-2.0, -1.2, 1], [2.2, 1.2, 1.2], [-1.6, 1.5, 0.85]].forEach(([x, z, s]) => {
    k.cyl(0.5 * s, 0.08, 0.1, k.mat(C.wood), n, [x, 0.42 * s, z])
    k.sphere(0.8 * s, k.mat(C.leaf, { spec: 0.05 }), n, [x, 0.95 * s, z], 12)
    k.sphere(0.55 * s, k.mat(C.leafDark, { spec: 0.05 }), n, [x + 0.2 * s, 1.25 * s, z - 0.1], 12)
  })
  k.shadow(6.4, 5, n, [0, 0.001, 0], 0.7)
  return { node: n, pool }
}

// ── Security & data ────────────────────────────────────────────────────────
export function shield(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; scale?: number } = {}) {
  const n = k.node('shield', parent, o.pos, o.rot, o.scale)
  const outline: [number, number][] = [[-0.95, 1.05], [-0.5, 1.12], [0, 1.18], [0.5, 1.12], [0.95, 1.05], [0.94, 0.4], [0.86, -0.05], [0.66, -0.5], [0.36, -0.88], [0, -1.12], [-0.36, -0.88], [-0.66, -0.5], [-0.86, -0.05], [-0.94, 0.4]]
  k.extrude(outline, 0.24, k.mat(C.blue, { spec: 0.6, gloss: 64, emissive: 0.08 }), n)
  k.extrude(outline.map(([x, y]) => [x * 0.84, y * 0.84 + 0.02] as [number, number]), 0.1, k.mat(C.navy, { spec: 0.4 }), n, [0, 0, -0.14])
  const lock = padlock(k, n, { pos: [0, -0.32, -0.22], scale: 0.62 })
  return { node: n, lock }
}

export function padlock(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; scale?: number } = {}) {
  const n = k.node('padlock', parent, o.pos, o.rot, o.scale)
  const gold = k.mat(C.gold, { spec: 0.8, gloss: 96 })
  k.slab(1.1, 0.9, 0.36, 0.14, gold, n, [0, 0.45, 0])
  const shackle = k.node('shackle', n, [0, 0.9, 0])
  k.tube([[-0.34, -0.05, 0], ...arc(0.34, PI, 0, 20, 0.45), [0.34, -0.05, 0]], 0.08, metal(k), shackle)
  k.disc(0.1, ink(k), n, [0, 0.5, -0.185], undefined, 20)
  k.extrude([[-0.05, 0], [0.05, 0], [0.08, -0.26], [-0.08, -0.26]], 0.01, ink(k), n, [0, 0.48, -0.185])
  return { node: n, shackle }
}

export function serverRack(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('rack', parent, pos, rot)
  k.box(1.5, 3.0, 1.2, dark(k), n, [0, 1.5, 0])
  k.plane(1.36, 2.8, k.screen(k.canvas(512, 1024, P.serverFront)), n, [0, 1.5, -0.602])
  k.shadow(2.2, 1.8, n)
  return n
}

export function database(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('db', parent, pos, undefined, scale)
  const body = k.mat(C.blue, { spec: 0.6, gloss: 64 }), ring = k.mat(C.blueBright, { emissive: 0.8 })
  const discs = [0, 1, 2].map(i => {
    const d = k.cyl(0.5, 1.6, 1.6, body, n, [0, 0.25 + i * 0.6, 0], undefined, 48)
    k.torus(1.6, 0.03, ring, n, [0, 0.5 + i * 0.6 + 0.05, 0], undefined, 48)
    return d
  })
  k.shadow(2.4, 2.4, n)
  return { node: n, discs }
}

// ── People, office, misc ───────────────────────────────────────────────────
export function person(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; shirt: string; skin?: string; hair?: string; scale?: number }) {
  const n = k.node('person', parent, o.pos, o.rot, o.scale)
  k.lathe([[0, 0], [0.62, 0], [0.68, 0.3], [0.64, 0.6], [0.5, 0.78], [0.24, 0.86], [0, 0.88]], k.mat(o.shirt, { spec: 0.1 }), n)
  const skin = k.mat(o.skin ?? '#7A4E2D', { spec: 0.2 })
  k.cyl(0.24, 0.22, 0.24, skin, n, [0, 0.95, 0])
  k.sphere(0.62, skin, n, [0, 1.36, 0], 20, [1, 1.08, 1])
  k.sphere(0.66, k.mat(o.hair ?? '#141010', { spec: 0.1 }), n, [0, 1.48, 0.06], 20, [1, 0.72, 1])
  k.shadow(1.6, 1.6, n)
  return { node: n }
}

export function desk(k: Kit, parent: Parent, pos?: V3) {
  const n = k.node('desk', parent, pos)
  const wood = k.mat(C.woodLight, { spec: 0.15 }), leg = dark(k)
  k.box(4.2, 0.12, 2.0, wood, n, [0, 1.5, 0])
  ;[[-1.95, -0.85], [1.95, -0.85], [-1.95, 0.85], [1.95, 0.85]].forEach(([x, z]) => k.box(0.1, 1.44, 0.1, leg, n, [x, 0.72, z]))
  k.shadow(5, 2.8, n)
  return n
}

export function plant(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('plant', parent, pos, undefined, scale)
  k.lathe([[0, 0], [0.3, 0], [0.42, 0.6], [0.44, 0.62], [0, 0.62]], k.mat('#E8E2D6', { spec: 0.2 }), n)
  const leaf = k.mat(C.leaf, { spec: 0.1 }), leaf2 = k.mat(C.leafDark, { spec: 0.1 })
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * PI * 2
    const l = k.sphere(0.5, i % 2 ? leaf : leaf2, n, [Math.cos(a) * 0.2, 0.95 + (i % 3) * 0.12, Math.sin(a) * 0.2], 10, [0.35, 1.2, 0.12])
    l.rotation.set(Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5)
  }
  return n
}

export function mug(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('mug', parent, pos, undefined, scale)
  const white = k.mat('#F2F3F7', { spec: 0.4 })
  k.lathe([[0, 0], [0.4, 0], [0.43, 0.04], [0.43, 0.92], [0.38, 0.92], [0.38, 0.08], [0, 0.08]], white, n)
  k.disc(0.38, k.mat('#3B2416', { spec: 0.6 }), n, [0, 0.78, 0], [PI / 2, 0, 0])
  k.torus(0.46, 0.08, white, n, [0.45, 0.48, 0], [PI / 2, 0, 0], 24)
  k.torus(0.86, 0.04, k.mat(C.blue, { spec: 0.3 }), n, [0, 0.7, 0], undefined, 40)
  k.shadow(1.2, 1.2, n)
  return n
}

export function book(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('book', parent, pos, rot)
  k.slab(3.5, 2.4, 0.06, 0.06, k.mat(C.navy, { spec: 0.2 }), n, [0, 0.03, 0], [PI / 2, 0, 0])
  const pages = k.mat(C.paper, { spec: 0.05 })
  ;[-1, 1].forEach(side => {
    const g = k.node('half', n, [0, 0.06, 0], [0, 0, side * -0.07])
    k.box(1.62, 0.16, 2.2, pages, g, [side * 0.83, 0.08, 0])
    k.plane(1.6, 2.18, k.screen(k.canvas(500, 680, P.bookPage(side > 0)), { lit: true }), g, [side * 0.83, 0.161, 0], [PI / 2, 0, 0])
  })
  k.shadow(4.4, 3.2, n)
  return n
}

export function trophy(k: Kit, parent: Parent, pos?: V3) {
  const n = k.node('trophy', parent, pos)
  const gold = k.mat(C.gold, { spec: 0.9, gloss: 96, emissive: 0.08 })
  k.box(1.3, 0.34, 1.3, dark(k), n, [0, 0.17, 0])
  k.box(0.9, 0.2, 0.9, dark(k), n, [0, 0.44, 0])
  k.plane(0.6, 0.14, k.mat(C.gold, { emissive: 0.4 }), n, [0, 0.17, -0.652])
  k.lathe([[0, 0], [0.34, 0], [0.34, 0.06], [0.14, 0.12], [0.08, 0.3], [0.08, 0.62], [0.16, 0.72], [0.5, 0.86], [0.62, 1.24], [0.64, 1.6], [0.56, 1.6], [0, 1.2]], gold, n, [0, 0.54, 0])
  ;[-1, 1].forEach(s => k.torus(0.5, 0.07, gold, n, [s * 0.66, 1.84, 0], [PI / 2, 0, 0], 24))
  k.shadow(2, 2, n)
  return n
}

export function rocket(k: Kit, parent: Parent, pos?: V3) {
  const n = k.node('rocket', parent, pos)
  const white = k.mat('#F1F3F8', { spec: 0.6, gloss: 64 }), red = k.mat(C.red, { spec: 0.5, gloss: 64 })
  k.lathe([[0, 0], [0.3, 0.02], [0.42, 0.35], [0.46, 1.1], [0.42, 1.7], [0.33, 2.0], [0, 2.0]], white, n)
  k.lathe([[0.33, 0], [0.24, 0.3], [0.12, 0.55], [0, 0.68]], red, n, [0, 2.0, 0])
  k.torus(0.32, 0.05, metal(k), n, [0, 1.4, -0.42], [PI / 2, 0, 0], 24)
  k.disc(0.15, k.mat(C.glass, { emissive: 0.6, spec: 1 }), n, [0, 1.4, -0.44], undefined, 20)
  for (let i = 0; i < 3; i++) {
    const g = k.node('fin', n, [0, 0, 0], [0, (i / 3) * PI * 2 + PI / 2, 0])
    k.extrude([[0.38, 0.0], [0.85, -0.2], [0.85, 0.15], [0.42, 0.7]], 0.06, red, g)
  }
  k.cyl(0.24, 0.42, 0.3, dark(k), n, [0, -0.1, 0])
  const flame = k.node('flame', n, [0, -0.22, 0])
  k.lathe([[0.2, 0], [0.24, -0.25], [0.14, -0.7], [0, -1.05]], k.mat(C.orange, { emissive: 1, alpha: 0.9 }), flame)
  k.lathe([[0.12, 0], [0.13, -0.2], [0.06, -0.5], [0, -0.65]], k.mat('#FFE9A8', { emissive: 1 }), flame)
  return { node: n, flame }
}

export function briefcase(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('briefcase', parent, pos, rot)
  const leather = k.mat('#5A3A24', { spec: 0.25, gloss: 24 })
  k.slab(2.4, 1.6, 0.7, 0.14, leather, n, [0, 0.8, 0])
  k.box(2.42, 0.06, 0.72, k.mat('#3E2718', { spec: 0.1 }), n, [0, 1.22, 0])
  k.tube([[-0.45, 1.6, 0], [-0.45, 1.9, 0], [0.45, 1.9, 0], [0.45, 1.6, 0]], 0.07, leather, n)
  ;[-0.7, 0.7].forEach(x => k.box(0.2, 0.16, 0.06, k.mat(C.gold, { spec: 0.9, gloss: 96 }), n, [x, 1.22, -0.37]))
  k.shadow(3.2, 1.6, n)
  return n
}

export function envelope(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('envelope', parent, pos, rot)
  const paper = k.mat('#F4F5FA', { spec: 0.1 })
  const letter = k.plane(1.9, 1.3, k.screen(k.canvas(600, 410, P.document_({ title: 'HELLO' })), { lit: true }), n, [0, 0.75, 0.06])
  k.box(2.3, 1.45, 0.06, paper, n, [0, 0.72, 0.06])
  k.plane(2.3, 1.45, k.screen(k.canvas(600, 380, P.envelopeFront), { lit: true }), n, [0, 0.72, 0.028])
  const flap = k.node('flap', n, [0, 1.445, 0.1], [-2.6, 0, 0])
  k.extrude([[-1.15, 0], [1.15, 0], [0, -0.8]], 0.02, k.mat('#E6E8F1', { spec: 0.1 }), flap)
  k.shadow(3, 1.4, n)
  return { node: n, letter, flap }
}

export function chatBubble(k: Kit, parent: Parent, pos?: V3, color = C.blue, scale = 1) {
  const n = k.node('bubble', parent, pos, undefined, scale)
  const w = 1.6, h = 1.0, r = 0.4
  const out = rrect(w, h, r)
  out.push([-w / 2 + r + 0.18, -h / 2], [-w / 2 + 0.05, -h / 2 - 0.38], [-w / 2 + r + 0.5, -h / 2])
  k.extrude(out, 0.16, k.mat(color, { spec: 0.5, gloss: 64, emissive: 0.1 }), n)
  ;[-0.38, 0, 0.38].forEach((x, i) => k.sphere(0.2, k.mat(C.white, { emissive: 0.4 }), n, [x, 0, -0.09], 12, [1, 1, 0.4]).name = `dot${i}`)
  return { node: n, dots: n.getChildMeshes().filter(m => m.name.startsWith('dot')) as Mesh[] }
}

export function documentModel(k: Kit, parent: Parent, o: { pos?: V3; rot?: V3; title?: string; accent?: string } = {}) {
  const n = k.node('doc', parent, o.pos, o.rot)
  k.box(1.8, 2.4, 0.03, k.mat(C.paper, { spec: 0.05 }), n, [0, 1.2, 0])
  k.plane(1.76, 2.36, k.screen(k.canvas(600, 800, P.document_({ title: o.title, accent: o.accent })), { lit: true }), n, [0, 1.2, -0.017])
  return n
}

export function seal(k: Kit, parent: Parent, pos?: V3, scale = 1) {
  const n = k.node('seal', parent, pos, undefined, scale)
  const gold = k.mat(C.gold, { spec: 0.9, gloss: 96 })
  const outline: [number, number][] = Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * PI * 2, r = i % 2 ? 0.5 : 0.56; return [Math.cos(a) * r, Math.sin(a) * r] })
  k.extrude(outline, 0.06, gold, n)
  k.disc(0.36, k.mat('#B8892A', { spec: 0.6 }), n, [0, 0, -0.035], undefined, 32)
  ;[-1, 1].forEach(s => k.extrude([[0, 0], [0.18, 0], [0.18, -0.7], [0.09, -0.58], [0, -0.7]], 0.02, k.mat(C.red, { spec: 0.3 }), n, [s * 0.18 - 0.09, -0.3, 0.04], [0, 0, s * 0.25]))
  return n
}

export function coins(k: Kit, parent: Parent, pos?: V3, count = 6) {
  const n = k.node('coins', parent, pos)
  const gold = k.mat(C.gold, { spec: 0.9, gloss: 96, emissive: 0.05 })
  for (let i = 0; i < count; i++) {
    k.cyl(0.14, 1.0, 1.0, gold, n, [Math.sin(i * 1.7) * 0.05, 0.07 + i * 0.15, Math.cos(i * 1.3) * 0.05], undefined, 40)
    k.torus(0.96, 0.03, gold, n, [Math.sin(i * 1.7) * 0.05, 0.14 + i * 0.15, Math.cos(i * 1.3) * 0.05], undefined, 40)
  }
  k.shadow(1.6, 1.6, n)
  return n
}

export function tag(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('tag', parent, pos, rot)
  k.extrude([[-1.0, 0], [-0.6, 0.5], [1.0, 0.5], [1.0, -0.5], [-0.6, -0.5]], 0.05, k.mat(C.gold, { spec: 0.5 }), n, undefined, undefined, [circle(0.11, -0.55, 0, 16)])
  k.plane(1.2, 0.7, k.screen(k.canvas(480, 280, P.priceTag), { lit: true }), n, [0.3, 0, -0.027])
  k.tube([[-0.55, 0, 0], [-0.9, 0.35, 0.05], [-1.4, 0.4, 0.1]], 0.015, k.mat(C.white), n)
  return n
}

export function idBadge(k: Kit, parent: Parent, pos?: V3, rot?: V3) {
  const n = k.node('badge', parent, pos, rot)
  k.slab(1.3, 1.9, 0.03, 0.1, k.mat('#FFFFFF', { spec: 0.2 }), n, [0, 0, 0])
  k.plane(1.28, 1.88, k.screen(k.canvas(400, 580, P.badge('ALFFY', 'Join the team')), { lit: true }), n, [0, 0, -0.017])
  k.tube([[-0.1, 0.95, 0], [-0.5, 1.8, 0.1], [0, 2.6, 0.2], [0.5, 1.8, 0.1], [0.1, 0.95, 0]], 0.04, k.mat(C.blue), n)
  return n
}
