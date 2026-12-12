'use client'

// ─────────────────────────────────────────────────────────────────────────────
// scenes.tsx — one composed 3D scene per page (CHG-2026-12-12-10)
// Every hero shows objects a visitor recognises at a glance and that say what
// the page is about: devices showing websites and apps, cameras and a live
// stream, a modern villa render, a shield and padlock, a trophy, a rocket…
// The portfolio scenes show the real client screenshots from /public/work.
// ─────────────────────────────────────────────────────────────────────────────

import type { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial'
import type { BaseTexture } from '@babylonjs/core/Materials/Textures/baseTexture'
import manifest from '@/public/work/manifest.json'
import type { SceneVariant } from './BabylonHero'
import type { Build, Built } from './stage'
import { Kit, C, type V3 } from './kit'
import * as M from './models'
import * as P from './screens'

const PI = Math.PI
const bob = (m: { position: { y: number } }, base: number, t: number, amp = 0.08, speed = 1.2, phase = 0) => { m.position.y = base + Math.sin(t * speed + phase) * amp }

// Real portfolio screenshots (only the ones the capture workflow produced)
type Shot = { ok?: boolean; desktop?: string; mobile?: string }
const SHOTS = Object.values((manifest as { shots: Record<string, Shot> }).shots).filter(s => s.ok && s.desktop && s.mobile) as Required<Shot>[]

function cycle(mats: StandardMaterial[], textures: BaseTexture[][], every = 6) {
  let last = -1
  return (t: number) => {
    if (!textures.length) return
    const i = Math.floor(t / every) % textures.length
    if (i === last) return
    last = i
    mats.forEach((m, j) => { m.emissiveTexture = textures[i][j] })
  }
}

function star(k: Kit, parent: Parameters<Kit['node']>[1], pos: V3, s: number) {
  const pts: [number, number][] = Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + (i / 10) * PI * 2, r = i % 2 ? 0.4 : 1; return [Math.cos(a) * r * s, Math.sin(a) * r * s] })
  return k.extrude(pts, 0.12 * s, k.mat(C.gold, { spec: 0.9, gloss: 96, emissive: 0.25 }), parent, pos)
}
function fan(cards: { rotation: { z: number } }[], t: number, spread = 0.2, speed = 0.7) {
  const open = 0.75 + 0.25 * Math.sin(t * speed)
  cards.forEach((c, i) => { c.rotation.z = (i - (cards.length - 1) / 2) * -spread * open })
}

// ── Scenes ──────────────────────────────────────────────────────────────────
const home: Build = (k) => {
  const root = k.node('root')
  M.laptop(k, root, { screen: k.canvas(1024, 640, P.website({ title: ['Websites that', 'grow business'] })) })
  const ph = M.phone(k, root, { pos: [2.45, 0, -0.75], rot: [0.16, -0.4, 0] })
  M.dslr(k, root, { pos: [-2.55, 0, -0.55], rot: [0, 0.6, 0], scale: 0.9 })
  M.mug(k, root, [2.1, 0, 1.1], 0.85)
  const sw = M.swatchFan(k, root, { pos: [-1.75, 0, 1.25], rot: [0, 0.25, 0] })
  return { root, view: { sway: 0.16, wide: { x: 0.24, y: 0.27, w: 0.4, h: 0.34 }, tall: { at: 0.21, band: 0.24 } }, tick: (t) => { fan(sw.cards, t); bob(ph.node, 0, t, 0.05, 1.1) } }
}

const servicesHub: Build = (k) => {
  const root = k.node('root')
  const ring = k.node('ring', root)
  const items: [(p: ReturnType<Kit['node']>) => void, number][] = [
    [p => M.laptop(k, p), 0.42],
    [p => M.phone(k, p), 0.75],
    [p => { M.magnifier(k, p, { pos: [0, 1.0, 0] }) }, 0.62],
    [p => { M.swatchFan(k, p) }, 0.62],
    [p => { M.clapper(k, p) }, 0.62],
    [p => { M.tripod(k, p, 1.6); M.videoCamera(k, p, { pos: [0, 1.7, 0], rot: [0, 0.4, 0] }) }, 0.5],
    [p => { M.villa(k, p) }, 0.3],
    [p => { M.shield(k, p, { pos: [0, 1.15, 0] }) }, 0.62],
  ]
  const slots = items.map(([make, s], i) => {
    const a = (i / items.length) * PI * 2
    const slot = k.node(`slot${i}`, ring, [Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4], undefined, s)
    make(slot)
    return slot
  })
  return {
    root, view: { sway: 0, zoom: 1.25, pitch: 0.28 },
    tick: (t) => {
      ring.rotation.y = -t * 0.22
      slots.forEach((s, i) => { s.rotation.y = t * 0.22; s.position.y = Math.sin(t * 1.1 + i) * 0.08 })
    },
  }
}

const svcWeb: Build = (k) => {
  const root = k.node('root')
  M.monitor(k, root, { pos: [0, 0, 0.9], screen: k.canvas(1024, 640, P.website({ title: ['Fast, modern', 'websites'] })) })
  M.laptop(k, root, { pos: [-1.9, 0, -0.7], rot: [0, 0.28, 0], screen: k.canvas(1024, 640, P.website({ title: ['Fast, modern', 'websites'] })) })
  const ph = M.phone(k, root, { pos: [2.4, 0, -0.9], rot: [0.14, -0.35, 0], screen: k.canvas(540, 1080, P.mobileSite()) })
  return { root, view: { sway: 0.14 }, tick: (t) => bob(ph.node, 0, t, 0.05) }
}

const svcApp: Build = (k) => {
  const root = k.node('root')
  const ph = M.phone(k, root, { pos: [0, 0, -0.4], rot: [0.08, -0.1, 0], scale: 1.35 })
  M.tablet(k, root, { pos: [-2.4, 0, 0.5], rot: [0.2, 0.4, 0] })
  const w1 = M.badgePlane(k, root, P.wireframe(0), 1.1, 1.6, [2.1, 2.2, 0.4], [0, -0.3, 0], 400)
  const w2 = M.badgePlane(k, root, P.wireframe(1), 1.1, 1.6, [2.9, 1.0, 1.0], [0, -0.4, 0], 400)
  k.tube([[0.75, 2.2, -0.2], [1.2, 2.5, 0], [1.55, 2.3, 0.3]], 0.025, k.mat(C.blueBright, { emissive: 0.8 }), root)
  k.tube([[2.3, 1.4, 0.4], [2.5, 1.6, 0.6], [2.6, 1.8, 0.8]], 0.025, k.mat(C.blueBright, { emissive: 0.8 }), root)
  return { root, view: { sway: 0.15 }, tick: (t) => { bob(ph.node, 0, t, 0.05); bob(w1, 2.2, t, 0.1, 0.9); bob(w2, 1.0, t, 0.1, 0.9, 2) } }
}

const svcSeo: Build = (k) => {
  const root = k.node('root')
  M.browserWindow(k, root, k.canvas(800, 900, P.searchResults), 2.4, 2.7, [-0.7, 1.75, 0.5], [0, 0.12, 0])
  const mg = M.magnifier(k, root, { pos: [0.1, 2.45, -0.5], rot: [0, 0.12, 0], scale: 0.75 })
  M.barChart(k, root, { pos: [2.3, 0, 0.1], rot: [0, -0.3, 0] })
  const pin = M.mapPin(k, root, { pos: [-2.7, 0, -0.5], scale: 1.1 })
  return { root, view: { sway: 0.12 }, tick: (t) => { mg.node.position.x = 0.1 + Math.sin(t * 0.6) * 0.25; bob(mg.node, 2.45, t, 0.12, 0.8); bob(pin.node, 0, t, 0.12, 2.2) } }
}

const svcBranding: Build = (k) => {
  const root = k.node('root')
  const sw = M.swatchFan(k, root, { pos: [-1.6, 0, 0.5], rot: [0, 0.25, 0] })
  M.businessCards(k, root, { pos: [0.9, 0, -0.5], rot: [0, -0.2, 0] })
  M.pencil(k, root, { pos: [1.2, 0.09, 1.0], rot: [0, 0.5, PI / 2] })
  const pen = M.penPath(k, root, [0.6, 2.5, 0.6], 0.7)
  return { root, view: { sway: 0.14 }, tick: (t) => { fan(sw.cards, t, 0.22); bob(pen.node, 2.5, t, 0.1, 0.8) } }
}

const svcMedia: Build = (k) => {
  const root = k.node('root')
  M.monitor(k, root, { pos: [0, 0, 0.8], screen: k.canvas(1024, 640, P.videoEditor) })
  const cl = M.clapper(k, root, { pos: [-2.4, 0, -0.5], rot: [0, 0.4, 0] })
  const reel = M.filmReel(k, root, { pos: [2.5, 1.06, -0.3], rot: [0, -0.4, 0] })
  return {
    root, view: { sway: 0.12 },
    tick: (t) => { const c = (t * 0.8) % 3; cl.arm.rotation.z = c < 0.25 ? 0.4 * (1 - c / 0.25) : c < 0.5 ? 0 : Math.min(0.4, (c - 0.5) * 0.6); reel.spin.rotation.z = t * 0.9 },
  }
}

const svcEvent: Build = (k) => {
  const root = k.node('root')
  const rig = k.node('rig', root, [-0.9, 0, 0.3], undefined, 1.25)
  M.tripod(k, rig, 1.25)
  const head = k.node('head', rig, [0, 1.35, 0], [0, 0.5, 0], 1.55)
  const cam = M.videoCamera(k, head)
  const sig = M.liveSignal(k, rig, [-0.1, 3.25, 0], 0.85)
  const badge = M.badgePlane(k, root, P.liveBadge, 1.5, 0.58, [1.55, 3.6, -0.3], [0, -0.2, 0])
  const ph = M.phone(k, root, { pos: [1.6, 0, -0.7], rot: [0.12, -0.3, 0], scale: 1.45, screen: k.canvas(540, 1080, P.liveStream) })
  return {
    root, view: { sway: 0.13 },
    tick: (t) => {
      cam.rec.visibility = Math.sin(t * 5) > 0 ? 1 : 0.15
      sig.arcs.forEach((a, i) => { a.visibility = 0.25 + 0.75 * Math.max(0, Math.sin(t * 3 - i * 0.9)) })
      badge.scaling.setAll(1 + Math.sin(t * 3) * 0.04)
      bob(ph.node, 0, t, 0.05)
    },
  }
}

const svcArchviz: Build = (k) => {
  const root = k.node('root')
  const v = M.villa(k, root)
  const water = v.pool.material as StandardMaterial
  return { root, view: { spin: 0.14, pitch: 0.42, zoom: 0.92 }, tick: (t) => { water.emissiveColor.set(0.08, 0.25 + Math.sin(t * 2) * 0.05, 0.42) } }
}

const svcSecurity: Build = (k) => {
  const root = k.node('root')
  M.serverRack(k, root, [1.9, 0, 1.0], [0, -0.3, 0])
  M.database(k, root, [-2.3, 0, 0.7], 0.85)
  const sh = M.shield(k, root, { pos: [0, 1.7, -0.5], scale: 1.3 })
  return {
    root, view: { sway: 0.14 },
    tick: (t) => {
      bob(sh.node, 1.7, t, 0.1, 1)
      const c = (t * 0.5) % 4
      sh.lock.shackle.position.y = 0.9 + (c > 3 ? Math.sin((c - 3) * PI) * 0.22 : 0)
    },
  }
}

const aboutHub: Build = (k) => {
  const root = k.node('root')
  M.desk(k, root)
  M.monitor(k, root, { pos: [0.2, 1.56, 0.25], screen: k.canvas(1024, 640, P.website({ title: ['Made in', 'Kampala'] })) }).node.scaling.setAll(0.72)
  M.plant(k, root, [-1.65, 1.56, 0.45], 0.95)
  M.mug(k, root, [1.55, 1.56, -0.35], 0.6)
  M.pencil(k, root, { pos: [-0.6, 1.64, -0.55], rot: [0, 1.2, PI / 2], length: 1.4 })
  return { root, view: { sway: 0.12 } }
}

const aboutStory: Build = (k) => {
  const root = k.node('root')
  const r = M.rocket(k, root, [0, 1.6, 0])
  r.node.rotation.z = -0.25
  const puff = k.mat('#E6E9F2', { spec: 0.05, alpha: 0.9 })
  const puffs = [[-0.6, 0.3, 0, 0.9], [0.4, 0.2, 0.2, 1.1], [0, 0.5, -0.3, 0.8], [-1.2, 0.15, 0.4, 0.7], [1.1, 0.2, 0.1, 0.75]].map(([x, y, z, d]) => k.sphere(d, puff, root, [x, y, z], 14))
  const stars = [[-2.2, 3.4, 0.5], [2.1, 3.0, 0.8], [1.6, 4.2, 0], [-1.4, 4.4, 0.2]].map((p, i) => star(k, root, p as V3, 0.18 + (i % 2) * 0.08))
  return {
    root, view: { sway: 0.1, pitch: 0.2 },
    tick: (t) => {
      bob(r.node, 1.6, t, 0.12, 1.4)
      r.flame.scaling.set(1, 0.85 + Math.sin(t * 22) * 0.15, 1)
      puffs.forEach((p, i) => p.scaling.setAll(1 + Math.sin(t * 1.5 + i) * 0.08))
      stars.forEach((s, i) => { s.rotation.z = t * 0.5 + i })
    },
  }
}

const aboutTeam: Build = (k) => {
  const root = k.node('root')
  const people = [
    M.person(k, root, { pos: [-1.6, 0, 0.3], rot: [0, 0.35, 0], shirt: C.teal, skin: '#6B4423' }),
    M.person(k, root, { pos: [0, 0, -0.1], shirt: C.blue, skin: '#4A2E1C', scale: 1.08 }),
    M.person(k, root, { pos: [1.6, 0, 0.3], rot: [0, -0.35, 0], shirt: C.gold, skin: '#8D5A35', hair: '#2A1A12' }),
  ]
  const b1 = M.chatBubble(k, root, [-1.3, 2.55, 0.2], C.blue, 0.7)
  const b2 = M.chatBubble(k, root, [1.5, 2.85, 0.2], C.purple, 0.6)
  return {
    root, view: { sway: 0.1 },
    tick: (t) => {
      bob(b1.node, 2.55, t, 0.08, 1.2); bob(b2.node, 2.85, t, 0.08, 1.2, 1.5)
      ;[...b1.dots, ...b2.dots].forEach((d, i) => { d.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.08 })
      people.forEach((p, i) => { p.node.rotation.y = [0.35, 0, -0.35][i] + Math.sin(t * 0.8 + i) * 0.08 })
    },
  }
}

const aboutWhy: Build = (k) => {
  const root = k.node('root')
  M.trophy(k, root, [0, 0, 0])
  const sl = M.seal(k, root, [-1.9, 1.4, 0], 1.1)
  const stars = [[1.6, 2.4, 0], [2.2, 1.4, 0.3], [-1.5, 2.8, 0.2]].map((p, i) => star(k, root, p as V3, 0.28 - i * 0.04))
  return { root, view: { sway: 0.14 }, tick: (t) => { sl.rotation.y = Math.sin(t) * 0.3; stars.forEach((s, i) => { s.rotation.y = t * 1.2 + i; bob(s, [2.4, 1.4, 2.8][i], t, 0.1, 1.3, i) }) } }
}

const portfolioHub: Build = (k) => {
  const root = k.node('root')
  const pairs = SHOTS.map(s => [k.image(s.desktop)])
  const cfg: [V3, number][] = [[[0, 1.7, 0], 0], [[-2.8, 1.45, 1.0], 0.5], [[2.8, 1.45, 1.0], -0.5]]
  const fallback = k.canvas(1024, 640, P.website())
  const wins = cfg.map(([p, ry], i) => M.browserWindow(k, root, pairs.length ? pairs[i % pairs.length][0] : fallback, 3.0, 1.875, p, [0, ry, 0]))
  const mats = wins.map(w => w.screen.material as StandardMaterial)
  const setFor = (i: number) => mats.map((_, j) => pairs[(i + j) % pairs.length]?.[0] ?? fallback)
  const tex = pairs.map((_, i) => setFor(i))
  const cyc = cycle(mats, tex, 5)
  const nodes = wins.map(w => w.node)
  return { root, view: { sway: 0.1 }, tick: (t) => { cyc(t); nodes.forEach((n, i) => bob(n, cfg[i][0][1], t, 0.07, 0.9, i * 1.4)) } }
}

const portfolioWeb: Build = (k) => {
  const root = k.node('root')
  const desk = SHOTS.map(s => k.image(s.desktop)), mob = SHOTS.map(s => k.image(s.mobile))
  const lap = M.laptop(k, root, desk.length ? { screen: desk[0] } : {})
  const ph = M.phone(k, root, { pos: [2.5, 0, -0.75], rot: [0.14, -0.35, 0], ...(mob.length ? { screen: mob[0] } : {}) })
  const cyc = cycle([lap.screen.material as StandardMaterial, ph.screen.material as StandardMaterial], desk.map((d, i) => [d, mob[i]]), 6)
  return { root, view: { sway: 0.14 }, tick: (t) => { cyc(t); bob(ph.node, 0, t, 0.05) } }
}

const portfolioBranding: Build = (k) => {
  const root = k.node('root')
  M.documentModel(k, root, { pos: [-0.3, 0, 1.0], rot: [-0.12, 0.1, 0], title: 'YOUR BRAND' })
  M.businessCards(k, root, { pos: [1.5, 0, -0.6], rot: [0, -0.25, 0] })
  const sw = M.swatchFan(k, root, { pos: [-2.1, 0, -0.1], rot: [0, 0.35, 0] })
  M.pencil(k, root, { pos: [0.2, 0.09, -0.9], rot: [0, -0.3, PI / 2], color: C.blue })
  return { root, view: { sway: 0.12 }, tick: (t) => fan(sw.cards, t, 0.2) }
}

const portfolioVideo: Build = (k) => {
  const root = k.node('root')
  M.tripod(k, root, 2.2, [0.2, 0, 0.6])
  const cam = M.videoCamera(k, root, { pos: [0.2, 2.3, 0.6], rot: [0, 0.6, 0] })
  const cl = M.clapper(k, root, { pos: [-2.2, 0, -0.5], rot: [0, 0.35, 0] })
  const reel = M.filmReel(k, root, { pos: [2.5, 1.06, -0.2], rot: [0, -0.45, 0] })
  return {
    root, view: { sway: 0.12 },
    tick: (t) => { cam.rec.visibility = Math.sin(t * 5) > 0 ? 1 : 0.15; const c = (t * 0.8) % 3; cl.arm.rotation.z = c < 0.25 ? 0.4 * (1 - c / 0.25) : c < 0.5 ? 0 : Math.min(0.4, (c - 0.5) * 0.6); reel.spin.rotation.z = t * 0.9 },
  }
}

const blogHub: Build = (k) => {
  const root = k.node('root')
  M.book(k, root, [0, 0, 0], [0, -0.1, 0])
  M.mug(k, root, [2.5, 0, 0.7], 0.85)
  M.pencil(k, root, { pos: [0.5, 0.4, -0.6], rot: [0, 0.35, PI / 2], color: C.blue, length: 2 })
  const ph = M.phone(k, root, { pos: [-2.6, 0, 0.6], rot: [0.2, 0.4, 0], screen: k.canvas(540, 1080, P.mobileSite()) })
  return { root, view: { sway: 0.12, pitch: 0.45 }, tick: (t) => bob(ph.node, 0, t, 0.04) }
}

const blogWebsite: Build = (k) => {
  const root = k.node('root')
  M.laptop(k, root)
  const ph = M.phone(k, root, { pos: [2.45, 0, -0.75], rot: [0.16, -0.4, 0], screen: k.canvas(540, 1080, P.mobileSite()) })
  return { root, view: { sway: 0.14 }, tick: (t) => bob(ph.node, 0, t, 0.05) }
}

const blogSeo: Build = (k) => {
  const root = k.node('root')
  M.browserWindow(k, root, k.canvas(800, 900, P.searchResults), 2.4, 2.7, [0, 1.75, 0.4], [0, 0.05, 0])
  const mg = M.magnifier(k, root, { pos: [0.8, 2.4, -0.5], scale: 0.75 })
  const pin = M.mapPin(k, root, { pos: [-2.1, 0, -0.4], scale: 1.1 })
  return { root, view: { sway: 0.12 }, tick: (t) => { mg.node.position.x = 0.8 + Math.sin(t * 0.6) * 0.3; bob(pin.node, 0, t, 0.12, 2.2) } }
}

const blogBranding: Build = (k) => {
  const root = k.node('root')
  const sw = M.swatchFan(k, root, { pos: [-1.2, 0, 0.3], rot: [0, 0.25, 0] })
  M.businessCards(k, root, { pos: [1.2, 0, -0.3], rot: [0, -0.2, 0] })
  return { root, view: { sway: 0.14 }, tick: (t) => fan(sw.cards, t, 0.22) }
}

const blogAds: Build = (k) => {
  const root = k.node('root')
  M.megaphone(k, root, { pos: [-1.0, 0, 0.2], rot: [0, -0.35, 0] })
  const icons = (['heart', 'thumb', 'chat', 'heart'] as const).map((g, i) => M.badgePlane(k, root, P.likeBubble([C.pink, C.blue, C.teal, C.red][i], g), 0.7, 0.7, [1.4 + i * 0.5, 1.2 + i * 0.5, -0.2], undefined, 256))
  return {
    root, view: { sway: 0.12 },
    tick: (t) => icons.forEach((ic, i) => {
      const c = (t * 0.35 + i * 0.25) % 1
      ic.position.set(0.9 + c * 2.4, 1.0 + c * 2.0 + Math.sin(t * 2 + i) * 0.1, -0.2)
      ic.visibility = c < 0.15 ? c / 0.15 : c > 0.8 ? (1 - c) / 0.2 : 1
      ic.scaling.setAll(0.6 + c * 0.6)
    }),
  }
}

const blogCode: Build = (k) => {
  const root = k.node('root')
  M.monitor(k, root, { pos: [0, 0, 0.6], screen: k.canvas(1024, 640, P.codeEditor) })
  const ph = M.phone(k, root, { pos: [2.6, 0, -0.8], rot: [0.14, -0.35, 0] })
  return { root, view: { sway: 0.12 }, tick: (t) => bob(ph.node, 0, t, 0.05) }
}

const blogVitals: Build = (k) => {
  const root = k.node('root')
  const g = M.gaugeModel(k, root, [0, 1.5, 0], 2.6)
  return {
    root, view: { sway: 0.12, pitch: 0.12 },
    tick: (t) => { const c = (t * 0.25) % 1, e = c < 0.6 ? 1 - Math.pow(1 - c / 0.6, 3) : 1; g.needle.rotation.z = PI * 1.12 - e * PI * 1.18 + (c >= 0.6 ? Math.sin(t * 6) * 0.015 : 0) },
  }
}

const blogSecurity: Build = (k) => {
  const root = k.node('root')
  const sh = M.shield(k, root, { pos: [-0.5, 1.4, -0.2], scale: 1.2 })
  M.serverRack(k, root, [1.7, 0, 0.8], [0, -0.3, 0])
  return { root, view: { sway: 0.14 }, tick: (t) => bob(sh.node, 1.4, t, 0.1) }
}

const blogMedia: Build = (k) => {
  const root = k.node('root')
  M.dslr(k, root, { pos: [-0.3, 0, -0.3], rot: [0, 0.55, 0], scale: 1.2 })
  const cl = M.clapper(k, root, { pos: [2.1, 0, 0.6], rot: [0, -0.35, 0] })
  return { root, view: { sway: 0.14 }, tick: (t) => { const c = (t * 0.8) % 3; cl.arm.rotation.z = c < 0.25 ? 0.4 * (1 - c / 0.25) : c < 0.5 ? 0 : Math.min(0.4, (c - 0.5) * 0.6) } }
}

const pricing: Build = (k) => {
  const root = k.node('root')
  M.coins(k, root, [-1.3, 0, 0.2], 7)
  M.coins(k, root, [-0.1, 0, -0.4], 4)
  M.coins(k, root, [0.9, 0, 0.5], 9)
  const tg = M.tag(k, root, [2.4, 1.8, -0.3], [0, -0.25, 0.2])
  return { root, view: { sway: 0.12 }, tick: (t) => { tg.rotation.z = 0.2 + Math.sin(t * 1.3) * 0.12; bob(tg, 1.8, t, 0.1) } }
}

const careers: Build = (k) => {
  const root = k.node('root')
  M.briefcase(k, root, [-0.9, 0, 0.2], [0, 0.3, 0])
  const b = M.idBadge(k, root, [1.7, 1.5, -0.3], [0, -0.25, 0])
  M.plant(k, root, [-2.9, 0, 0.9], 1.2)
  return { root, view: { sway: 0.13 }, tick: (t) => { b.rotation.z = Math.sin(t * 1.1) * 0.08; bob(b, 1.5, t, 0.08) } }
}

const contact: Build = (k) => {
  const root = k.node('root')
  const env = M.envelope(k, root, [0, 0, 0], [-0.1, 0, 0])
  const bub = M.chatBubble(k, root, [2.2, 2.4, -0.2], C.blue, 0.9)
  const pin = M.mapPin(k, root, { pos: [-2.4, 0, -0.4], scale: 1.2, color: C.blue })
  return {
    root, view: { sway: 0.14 },
    tick: (t) => {
      const c = (t * 0.3) % 2, o = c < 1 ? Math.min(1, c * 2) : Math.max(0, 1 - (c - 1) * 2)
      env.flap.rotation.x = -2.6 * o
      env.letter.position.y = 0.75 + o * 0.7
      bob(bub.node, 2.4, t, 0.1); bub.dots.forEach((d, i) => { d.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.08 })
      bob(pin.node, 0, t, 0.12, 2.2)
    },
  }
}

const legalPrivacy: Build = (k) => {
  const root = k.node('root')
  M.documentModel(k, root, { pos: [-1.0, 0, 0.6], rot: [-0.1, 0.25, 0], title: 'PRIVACY' })
  const lock = M.padlock(k, root, { pos: [1.0, 0.6, -0.4], scale: 1.6 })
  return { root, view: { sway: 0.12 }, tick: (t) => { bob(lock.node, 0.6, t, 0.08); const c = (t * 0.5) % 4; lock.shackle.position.y = 0.9 + (c > 3 ? Math.sin((c - 3) * PI) * 0.22 : 0) } }
}

const legalTerms: Build = (k) => {
  const root = k.node('root')
  M.documentModel(k, root, { pos: [-0.7, 0, 0.9], rot: [-0.08, 0.12, 0], title: 'TERMS' })
  M.documentModel(k, root, { pos: [0.2, 0, 0.4], rot: [-0.1, -0.08, 0], title: 'AGREEMENT' })
  const s = M.seal(k, root, [1.3, 0.8, -0.2], 1.2)
  M.pencil(k, root, { pos: [-0.3, 0.09, -0.8], rot: [0, -0.4, PI / 2], color: C.navy })
  return { root, view: { sway: 0.12 }, tick: (t) => { s.rotation.y = Math.sin(t) * 0.3; bob(s, 0.8, t, 0.08) } }
}

const legalData: Build = (k) => {
  const root = k.node('root')
  M.database(k, root, [-1.4, 0, 0.3])
  M.serverRack(k, root, [1.5, 0, 0.9], [0, -0.3, 0])
  const sh = M.shield(k, root, { pos: [0.2, 2.6, -0.6], scale: 0.7 })
  return { root, view: { sway: 0.12 }, tick: (t) => bob(sh.node, 2.6, t, 0.1) }
}

const SCENES: Record<SceneVariant, Build> = {
  'home': home,
  'about-hub': aboutHub, 'about-story': aboutStory, 'about-team': aboutTeam, 'about-why': aboutWhy,
  'services-hub': servicesHub, 'svc-web': svcWeb, 'svc-app': svcApp, 'svc-seo': svcSeo, 'svc-branding': svcBranding,
  'svc-media': svcMedia, 'svc-event': svcEvent, 'svc-archviz': svcArchviz, 'svc-security': svcSecurity,
  'portfolio-hub': portfolioHub, 'portfolio-web': portfolioWeb, 'portfolio-branding': portfolioBranding, 'portfolio-video': portfolioVideo,
  'blog-hub': blogHub, 'blog-website': blogWebsite, 'blog-seo': blogSeo, 'blog-branding': blogBranding, 'blog-ads': blogAds,
  'blog-nextjs': blogCode, 'blog-app': svcApp, 'blog-vitals': blogVitals, 'blog-security': blogSecurity, 'blog-media': blogMedia,
  'pricing': pricing, 'careers': careers, 'contact': contact,
  'legal-privacy': legalPrivacy, 'legal-terms': legalTerms, 'legal-data': legalData,
}

export function sceneFor(variant: SceneVariant): Build { return SCENES[variant] ?? home }
export type { Built }

// The component BabylonSceneInner lazy-loads: one chunk holds the toolkit, models and scenes
import Stage from './stage'
export default function HeroScene({ variant, compact }: { variant: SceneVariant; compact?: boolean }) {
  return <Stage build={sceneFor(variant)} compact={compact} />
}
