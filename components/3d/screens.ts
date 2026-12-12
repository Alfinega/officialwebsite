// ─────────────────────────────────────────────────────────────────────────────
// screens.ts — painters for the textures shown on 3D models (CHG-2026-12-12-10)
// Each painter draws onto a 2D canvas that kit.canvas() turns into a texture:
// websites on laptop screens, app UIs on phones, search results, code, a video
// editor timeline, documents, labels. Copy is generic ("yourbusiness.ug") so no
// mock-up reads as a claim about a real client or a real result.
// ─────────────────────────────────────────────────────────────────────────────

import { rr, text, bars, C } from './kit'

type Ctx = CanvasRenderingContext2D
export type Painter = (ctx: Ctx, w: number, h: number) => void

const BG = '#0B1020', PANEL = '#151B30', LINE = '#2A3150', MUTED = '#6E7699'

function dots(ctx: Ctx, x: number, y: number, r: number) {
  ;['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { ctx.beginPath(); ctx.arc(x + i * r * 3.4, y, r, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill() })
}
function grad(ctx: Ctx, x: number, y: number, w: number, h: number, a: string, b: string, vertical = false) {
  const g = vertical ? ctx.createLinearGradient(x, y, x, y + h) : ctx.createLinearGradient(x, y, x + w, y + h)
  g.addColorStop(0, a); g.addColorStop(1, b); return g
}
function landscape(ctx: Ctx, x: number, y: number, w: number, h: number, a = '#2C6FED', b = '#8B7CF6') {
  ctx.save(); rr(ctx, x, y, w, h, 18); ctx.clip()
  ctx.fillStyle = grad(ctx, x, y, w, h, a, b); ctx.fillRect(x, y, w, h)
  ctx.beginPath(); ctx.arc(x + w * 0.72, y + h * 0.32, h * 0.12, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,230,150,0.95)'; ctx.fill()
  ctx.fillStyle = 'rgba(10,16,40,0.55)'
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.3, y + h * 0.48); ctx.lineTo(x + w * 0.55, y + h); ctx.fill()
  ctx.fillStyle = 'rgba(10,16,40,0.8)'
  ctx.beginPath(); ctx.moveTo(x + w * 0.35, y + h); ctx.lineTo(x + w * 0.68, y + h * 0.55); ctx.lineTo(x + w, y + h * 0.9); ctx.lineTo(x + w, y + h); ctx.fill()
  ctx.restore()
}

/** A modern business website in a browser window. */
export const website = (o: { title?: [string, string]; accent?: string; url?: string } = {}): Painter => (ctx, w, h) => {
  const s = w / 1024, A = o.accent ?? C.blue
  ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = PANEL; ctx.fillRect(0, 0, w, 46 * s); dots(ctx, 24 * s, 23 * s, 6.5 * s)
  rr(ctx, 110 * s, 11 * s, 430 * s, 24 * s, 12 * s, BG); text(ctx, o.url ?? 'yourbusiness.ug', 130 * s, 23 * s, 15 * s, MUTED, 500)
  // nav
  ctx.beginPath(); ctx.arc(52 * s, 86 * s, 14 * s, 0, Math.PI * 2); ctx.fillStyle = A; ctx.fill()
  text(ctx, 'Brand', 76 * s, 86 * s, 22 * s, '#fff', 800)
  ;['Home', 'Services', 'Work', 'About'].forEach((l, i) => text(ctx, l, (420 + i * 110) * s, 86 * s, 17 * s, '#AEB6D6', 500))
  rr(ctx, 860 * s, 66 * s, 130 * s, 40 * s, 20 * s, A); text(ctx, 'Contact', 925 * s, 86 * s, 16 * s, '#fff', 700, 'center')
  // hero
  const [l1, l2] = o.title ?? ['Grow your', 'business online']
  text(ctx, l1, 40 * s, 190 * s, 58 * s, '#fff', 800); text(ctx, l2, 40 * s, 256 * s, 58 * s, A === C.blue ? C.blueBright : A, 800)
  bars(ctx, 42 * s, 300 * s, [420 * s, 360 * s, 250 * s], 12 * s, 12 * s, '#3A4266')
  rr(ctx, 40 * s, 392 * s, 170 * s, 50 * s, 25 * s, A); text(ctx, 'Get started', 125 * s, 417 * s, 17 * s, '#fff', 700, 'center')
  rr(ctx, 224 * s, 392 * s, 150 * s, 50 * s, 25 * s); ctx.strokeStyle = '#3A4266'; ctx.lineWidth = 2 * s; ctx.stroke()
  text(ctx, 'Our work', 299 * s, 417 * s, 17 * s, '#D6DBF0', 600, 'center')
  landscape(ctx, 560 * s, 140 * s, 424 * s, 300 * s, A, C.purple)
  // cards
  for (let i = 0; i < 3; i++) {
    const x = (40 + i * 320) * s
    rr(ctx, x, 476 * s, 296 * s, 150 * s, 14 * s, PANEL)
    rr(ctx, x + 20 * s, 496 * s, 40 * s, 40 * s, 10 * s, [A, C.teal, C.gold][i])
    bars(ctx, x + 20 * s, 556 * s, [200 * s, 240 * s, 150 * s], 10 * s, 10 * s, LINE)
  }
}

/** The same website laid out for a phone. */
export const mobileSite = (o: { accent?: string } = {}): Painter => (ctx, w, h) => {
  const s = w / 540, A = o.accent ?? C.blue
  ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h)
  text(ctx, '9:41', 40 * s, 40 * s, 22 * s, '#fff', 700)
  rr(ctx, 440 * s, 30 * s, 50 * s, 20 * s, 6 * s, '#fff')
  ctx.beginPath(); ctx.arc(60 * s, 110 * s, 18 * s, 0, Math.PI * 2); ctx.fillStyle = A; ctx.fill()
  text(ctx, 'Brand', 90 * s, 110 * s, 28 * s, '#fff', 800)
  for (let i = 0; i < 3; i++) rr(ctx, 440 * s, (96 + i * 12) * s, 56 * s, 5 * s, 3 * s, '#AEB6D6')
  text(ctx, 'Grow your', 40 * s, 220 * s, 56 * s, '#fff', 800); text(ctx, 'business', 40 * s, 284 * s, 56 * s, C.blueBright, 800)
  bars(ctx, 42 * s, 330 * s, [420 * s, 380 * s, 260 * s], 14 * s, 14 * s, '#3A4266')
  rr(ctx, 40 * s, 440 * s, 460 * s, 70 * s, 35 * s, A); text(ctx, 'Get started', 270 * s, 475 * s, 24 * s, '#fff', 700, 'center')
  landscape(ctx, 40 * s, 540 * s, 460 * s, 280 * s, A, C.purple)
  rr(ctx, 40 * s, 850 * s, 460 * s, 180 * s, 18 * s, PANEL)
  rr(ctx, 64 * s, 874 * s, 56 * s, 56 * s, 14 * s, C.teal)
  bars(ctx, 64 * s, 950 * s, [360 * s, 280 * s], 14 * s, 14 * s, LINE)
}

/** A mobile app home screen (orders / payments style). */
export const appScreen = (o: { accent?: string; title?: string } = {}): Painter => (ctx, w, h) => {
  const s = w / 540, A = o.accent ?? C.blue
  ctx.fillStyle = '#0E1222'; ctx.fillRect(0, 0, w, h)
  text(ctx, '9:41', 40 * s, 40 * s, 22 * s, '#fff', 700); rr(ctx, 440 * s, 30 * s, 50 * s, 20 * s, 6 * s, '#fff')
  text(ctx, 'Good morning', 40 * s, 110 * s, 22 * s, MUTED, 500)
  text(ctx, o.title ?? 'Your orders', 40 * s, 150 * s, 38 * s, '#fff', 800)
  ctx.beginPath(); ctx.arc(470 * s, 130 * s, 30 * s, 0, Math.PI * 2); ctx.fillStyle = C.gold; ctx.fill()
  ctx.fillStyle = grad(ctx, 40 * s, 200 * s, 460 * s, 210 * s, A, C.purple); rr(ctx, 40 * s, 200 * s, 460 * s, 210 * s, 28 * s); ctx.fill()
  text(ctx, 'This week', 72 * s, 245 * s, 22 * s, 'rgba(255,255,255,0.8)', 500)
  text(ctx, '24 orders', 72 * s, 300 * s, 50 * s, '#fff', 800)
  bars(ctx, 72 * s, 350 * s, [200 * s], 12 * s, 0, 'rgba(255,255,255,0.45)')
  ;[C.teal, C.gold, C.pink, C.blueBright].forEach((c, i) => {
    const x = (80 + i * 115) * s
    ctx.beginPath(); ctx.arc(x, 480 * s, 38 * s, 0, Math.PI * 2); ctx.fillStyle = PANEL; ctx.fill()
    ctx.beginPath(); ctx.arc(x, 480 * s, 14 * s, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill()
  })
  for (let i = 0; i < 4; i++) {
    const y = (570 + i * 104) * s
    rr(ctx, 40 * s, y, 460 * s, 88 * s, 20 * s, PANEL)
    ctx.beginPath(); ctx.arc(88 * s, y + 44 * s, 24 * s, 0, Math.PI * 2); ctx.fillStyle = [C.teal, C.orange, C.purple, C.green][i]; ctx.fill()
    bars(ctx, 128 * s, y + 26 * s, [180 * s, 120 * s], 12 * s, 14 * s, i === 0 ? '#C9D2F2' : LINE)
    rr(ctx, 400 * s, y + 32 * s, 76 * s, 24 * s, 12 * s, i === 0 ? A : LINE)
  }
  ctx.fillStyle = PANEL; ctx.fillRect(0, h - 110 * s, w, 110 * s)
  for (let i = 0; i < 4; i++) rr(ctx, (70 + i * 120) * s, h - 72 * s, 36 * s, 36 * s, 10 * s, i === 0 ? A : '#3A4266')
}

/** A web-app / analytics dashboard. */
export const dashboard = (o: { accent?: string } = {}): Painter => (ctx, w, h) => {
  const s = w / 1024, A = o.accent ?? C.blue
  ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#0F1428'; ctx.fillRect(0, 0, 170 * s, h)
  ctx.beginPath(); ctx.arc(46 * s, 46 * s, 16 * s, 0, Math.PI * 2); ctx.fillStyle = A; ctx.fill()
  for (let i = 0; i < 6; i++) rr(ctx, 28 * s, (110 + i * 56) * s, (i === 1 ? 120 : 100) * s, 30 * s, 8 * s, i === 1 ? 'rgba(44,111,237,0.35)' : '#1A2140')
  text(ctx, 'Overview', 200 * s, 52 * s, 30 * s, '#fff', 800)
  rr(ctx, 780 * s, 30 * s, 210 * s, 44 * s, 22 * s, PANEL)
  const labels = ['Visitors', 'Enquiries', 'Sales']
  labels.forEach((l, i) => {
    const x = (200 + i * 270) * s
    rr(ctx, x, 100 * s, 250 * s, 120 * s, 16 * s, PANEL)
    text(ctx, l, x + 22 * s, 132 * s, 18 * s, MUTED, 600)
    ctx.strokeStyle = [A, C.teal, C.gold][i]; ctx.lineWidth = 4 * s; ctx.beginPath()
    for (let k = 0; k <= 8; k++) { const px = x + 22 * s + k * 26 * s, py = 196 * s - (k * 4 + Math.sin(k * 1.7 + i) * 9) * s; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py) }
    ctx.stroke()
  })
  rr(ctx, 200 * s, 244 * s, 520 * s, 360 * s, 16 * s, PANEL)
  const pts: [number, number][] = Array.from({ length: 11 }, (_, k) => [230 * s + k * 46 * s, 560 * s - (k * 22 + Math.sin(k * 1.3) * 26) * s])
  ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.lineTo(pts[10][0], 580 * s); ctx.lineTo(pts[0][0], 580 * s); ctx.closePath()
  ctx.fillStyle = grad(ctx, 0, 280 * s, 0, 300 * s, 'rgba(44,111,237,0.55)', 'rgba(44,111,237,0)', true); ctx.fill()
  ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = C.blueBright; ctx.lineWidth = 5 * s; ctx.stroke()
  rr(ctx, 744 * s, 244 * s, 246 * s, 360 * s, 16 * s, PANEL)
  ;[0.5, 0.8, 0.62, 0.95, 0.7].forEach((v, i) => rr(ctx, (772 + i * 42) * s, (570 - v * 260) * s, 26 * s, v * 260 * s, 6 * s, i === 3 ? C.teal : '#33407A'))
}

/** Search results page with the client's site in first place. */
export const searchResults: Painter = (ctx, w, h) => {
  const s = w / 800
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h)
  rr(ctx, 40 * s, 40 * s, 720 * s, 70 * s, 35 * s, '#F1F3F8')
  ctx.strokeStyle = '#7A84A6'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.arc(86 * s, 72 * s, 14 * s, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(96 * s, 83 * s); ctx.lineTo(108 * s, 95 * s); ctx.stroke()
  text(ctx, 'web design kampala', 126 * s, 75 * s, 28 * s, '#1A1F33', 500)
  for (let i = 0; i < 4; i++) {
    const y = (150 + i * 180) * s
    if (i === 0) { rr(ctx, 26 * s, y - 14 * s, 748 * s, 166 * s, 18 * s, '#EAF1FF'); ctx.strokeStyle = C.blue; ctx.lineWidth = 4 * s; ctx.stroke() }
    ctx.beginPath(); ctx.arc(66 * s, y + 24 * s, 16 * s, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? C.blue : '#C5CBDC'; ctx.fill()
    text(ctx, i === 0 ? 'yourbusiness.ug' : 'example.com', 94 * s, y + 24 * s, 20 * s, '#4D5675', 500)
    text(ctx, i === 0 ? 'Your Business — Kampala' : 'Another result', 44 * s, y + 74 * s, 32 * s, i === 0 ? '#1A4FD0' : '#5A6FB8', 700)
    bars(ctx, 44 * s, y + 104 * s, [620 * s, 480 * s], 12 * s, 12 * s, '#D3D8E6')
    if (i === 0) { rr(ctx, 660 * s, y + 6 * s, 90 * s, 40 * s, 20 * s, C.blue); text(ctx, '#1', 705 * s, y + 26 * s, 22 * s, '#fff', 800, 'center') }
  }
}

/** A code editor. */
export const codeEditor: Painter = (ctx, w, h) => {
  const s = w / 1024
  ctx.fillStyle = '#0D1117'; ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#161B22'; ctx.fillRect(0, 0, w, 46 * s); dots(ctx, 24 * s, 23 * s, 6.5 * s)
  rr(ctx, 100 * s, 8 * s, 170 * s, 38 * s, 8 * s, '#0D1117'); text(ctx, 'page.tsx', 120 * s, 27 * s, 16 * s, '#C9D1D9', 500)
  const K = '#FF7B72', F = '#D2A8FF', S = '#A5D6FF', T = '#7EE787', P = '#C9D1D9', M = '#8B949E'
  const lines: [string, string][][] = [
    [['import ', K], ['{ Hero } ', P], ['from ', K], ["'./hero'", S]],
    [],
    [['export default function ', K], ['Home', F], ['() {', P]],
    [['  return ', K], ['(', P]],
    [['    <', P], ['main ', T], ['className', F], ['=', P], ['"page"', S], ['>', P]],
    [['      <', P], ['Hero ', T], ['title', F], ['=', P], ['"Grow online"', S], [' />', P]],
    [['      <', P], ['Services ', T], ['items', F], ['={', P], ['list', P], ['} />', P]],
    [['      <', P], ['Contact ', T], ['/>', P]],
    [['    </', P], ['main', T], ['>', P]],
    [['  )', P]],
    [['}', P]],
    [],
    [['// fast, accessible, mobile-first', M]],
  ]
  lines.forEach((toks, i) => {
    const y = (84 + i * 40) * s
    text(ctx, String(i + 1), 46 * s, y, 18 * s, '#484F58', 500, 'right')
    let x = 74 * s
    ctx.font = `500 ${21 * s}px Menlo, Consolas, monospace`
    toks.forEach(([t, c]) => { ctx.fillStyle = c; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y); x += ctx.measureText(t).width })
  })
  rr(ctx, 74 * s, (84 + 5 * 40 - 16) * s, 4 * s, 32 * s, 2 * s, C.blueBright)
}

/** A video editor: preview on top, tracks and playhead below. */
export const videoEditor: Painter = (ctx, w, h) => {
  const s = w / 1024
  ctx.fillStyle = '#0C0F1A'; ctx.fillRect(0, 0, w, h)
  landscape(ctx, 262 * s, 22 * s, 500 * s, 282 * s, '#F08A3C', '#8B3CF0')
  rr(ctx, 30 * s, 22 * s, 210 * s, 282 * s, 12 * s, PANEL)
  for (let i = 0; i < 6; i++) rr(ctx, (44 + (i % 2) * 96) * s, (38 + Math.floor(i / 2) * 86) * s, 86 * s, 72 * s, 8 * s, ['#2C6FED', '#22B8A6', '#E8527E', '#D4A843', '#8B7CF6', '#3AA0E8'][i])
  rr(ctx, 784 * s, 22 * s, 210 * s, 282 * s, 12 * s, PANEL)
  bars(ctx, 806 * s, 50 * s, [160 * s, 120 * s, 150 * s, 100 * s, 140 * s], 12 * s, 26 * s, LINE)
  ctx.beginPath(); ctx.moveTo(500 * s, 322 * s); ctx.lineTo(500 * s, 346 * s); ctx.lineTo(522 * s, 334 * s); ctx.fillStyle = '#fff'; ctx.fill()
  ctx.fillStyle = '#121729'; ctx.fillRect(0, 362 * s, w, h - 362 * s)
  const tracks: [number, number, string][][] = [
    [[60, 220, '#2C6FED'], [290, 200, '#2C6FED'], [500, 300, '#5B8CFF'], [810, 180, '#2C6FED']],
    [[140, 160, '#8B7CF6'], [520, 140, '#8B7CF6']],
    [[60, 460, '#22B8A6'], [530, 460, '#22B8A6']],
    [[60, 930, '#D4A843']],
  ]
  tracks.forEach((clips, r) => {
    const y = (384 + r * 62) * s
    clips.forEach(([x, cw, c]) => {
      rr(ctx, x * s, y, cw * s, 48 * s, 8 * s, c)
      if (r >= 2) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let k = 0; k < cw / 6; k++) { const a = Math.abs(Math.sin(k * 0.9 + r)) * 18 + 3; ctx.fillRect((x + k * 6 + 2) * s, y + (24 - a) * s, 3 * s, a * 2 * s) } }
    })
  })
  ctx.fillStyle = C.red; ctx.fillRect(612 * s, 370 * s, 4 * s, h - 370 * s)
  ctx.beginPath(); ctx.moveTo(604 * s, 366 * s); ctx.lineTo(624 * s, 366 * s); ctx.lineTo(614 * s, 380 * s); ctx.fill()
}

/** A live stream on a phone: stage, speaker, LIVE badge, reactions. */
export const liveStream: Painter = (ctx, w, h) => {
  const s = w / 540
  ctx.fillStyle = grad(ctx, 0, 0, 0, h, '#1B1238', '#07070F', true); ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 3; i++) {
    const x = (120 + i * 150) * s
    ctx.beginPath(); ctx.moveTo(x - 10 * s, 0); ctx.lineTo(x + 10 * s, 0); ctx.lineTo(x + 120 * s, 700 * s); ctx.lineTo(x - 120 * s, 700 * s); ctx.closePath()
    ctx.fillStyle = 'rgba(255,220,160,0.10)'; ctx.fill()
  }
  ctx.fillStyle = '#2A1F4A'; ctx.fillRect(0, 640 * s, w, 60 * s)
  ctx.fillStyle = '#05050B'
  ctx.beginPath(); ctx.arc(270 * s, 430 * s, 40 * s, 0, Math.PI * 2); ctx.fill()
  rr(ctx, 205 * s, 470 * s, 130 * s, 190 * s, 50 * s, '#05050B')
  rr(ctx, 222 * s, 560 * s, 96 * s, 120 * s, 6 * s, '#3A2C66')
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc((20 + i * 85) * s, 760 * s, 46 * s, 0, Math.PI * 2); ctx.fillStyle = '#05050B'; ctx.fill() }
  ctx.fillRect(0, 760 * s, w, h)
  rr(ctx, 30 * s, 60 * s, 120 * s, 48 * s, 10 * s, C.red); ctx.beginPath(); ctx.arc(56 * s, 84 * s, 8 * s, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill()
  text(ctx, 'LIVE', 72 * s, 85 * s, 26 * s, '#fff', 800)
  rr(ctx, 162 * s, 60 * s, 110 * s, 48 * s, 10 * s, 'rgba(0,0,0,0.55)'); text(ctx, '1.2K', 217 * s, 85 * s, 22 * s, '#fff', 700, 'center')
  ;[[60, 860, 300], [60, 930, 230]].forEach(([x, y, cw]) => { rr(ctx, x * s, y * s, cw * s, 52 * s, 26 * s, 'rgba(255,255,255,0.14)') })
  ;[[470, 900, C.pink], [440, 820, C.red], [480, 740, C.pink]].forEach(([x, y, c]) => heart(ctx, (x as number) * s, (y as number) * s, 22 * s, c as string))
}
function heart(ctx: Ctx, x: number, y: number, r: number, c: string) {
  ctx.beginPath(); ctx.moveTo(x, y + r * 0.9)
  ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.3, x, y - r * 0.45)
  ctx.bezierCurveTo(x + r * 0.6, y - r * 1.3, x + r * 1.6, y - r * 0.2, x, y + r * 0.9)
  ctx.fillStyle = c; ctx.fill()
}
export const heartIcon = (c = C.pink): Painter => (ctx, w) => heart(ctx, w / 2, w / 2, w * 0.32, c)
export const likeBubble = (c: string, glyph: 'heart' | 'thumb' | 'chat'): Painter => (ctx, w, h) => {
  ctx.beginPath(); ctx.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill()
  if (glyph === 'heart') heart(ctx, w / 2, h / 2, w * 0.2, '#fff')
  else if (glyph === 'chat') { rr(ctx, w * 0.27, h * 0.3, w * 0.46, h * 0.32, w * 0.08, '#fff'); ctx.beginPath(); ctx.moveTo(w * 0.36, h * 0.6); ctx.lineTo(w * 0.33, h * 0.72); ctx.lineTo(w * 0.46, h * 0.6); ctx.fill() }
  else { rr(ctx, w * 0.3, h * 0.44, w * 0.12, h * 0.26, 4, '#fff'); rr(ctx, w * 0.45, h * 0.42, w * 0.26, h * 0.28, w * 0.05, '#fff'); rr(ctx, w * 0.47, h * 0.26, w * 0.1, h * 0.2, w * 0.05, '#fff') }
}

export const keyboard: Painter = (ctx, w, h) => {
  ctx.fillStyle = '#1A1E2C'; ctx.fillRect(0, 0, w, h)
  const rows = 5, cols = 14, kw = w / cols, kh = (h * 0.62) / rows
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (r === rows - 1 && c > 3 && c < 10) continue
    rr(ctx, c * kw + kw * 0.12, r * kh + kh * 0.14 + h * 0.03, kw * 0.76, kh * 0.72, kw * 0.12, '#0D0F18')
  }
  rr(ctx, 4 * kw + kw * 0.12, (rows - 1) * kh + kh * 0.14 + h * 0.03, 6 * kw - kw * 0.24, kh * 0.72, kw * 0.12, '#0D0F18')
  rr(ctx, w * 0.34, h * 0.7, w * 0.32, h * 0.26, 14, '#232838')
}

export const document_ = (o: { title?: string; accent?: string; seal?: boolean } = {}): Painter => (ctx, w, h) => {
  const s = w / 600
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, w, h)
  rr(ctx, 50 * s, 50 * s, 60 * s, 60 * s, 14 * s, o.accent ?? C.blue)
  text(ctx, o.title ?? 'AGREEMENT', 130 * s, 82 * s, 34 * s, '#1A1F33', 800)
  for (let i = 0; i < 13; i++) bars(ctx, 50 * s, (150 + i * 40) * s, [(i % 4 === 3 ? 330 : 500) * s], 10 * s, 0, '#CFCABF')
  ctx.strokeStyle = '#1A1F33'; ctx.lineWidth = 3 * s; ctx.beginPath()
  ctx.moveTo(60 * s, 720 * s); ctx.bezierCurveTo(100 * s, 680 * s, 130 * s, 760 * s, 170 * s, 705 * s); ctx.bezierCurveTo(190 * s, 690 * s, 210 * s, 730 * s, 250 * s, 710 * s); ctx.stroke()
  ctx.fillStyle = '#9C968A'; ctx.fillRect(50 * s, 740 * s, 240 * s, 2 * s)
}

export const businessCard = (o: { dark?: boolean } = {}): Painter => (ctx, w, h) => {
  const s = w / 700
  ctx.fillStyle = o.dark ? C.navy : '#FFFFFF'; ctx.fillRect(0, 0, w, h)
  ctx.beginPath(); ctx.arc(110 * s, 200 * s, 56 * s, 0, Math.PI * 2); ctx.fillStyle = o.dark ? C.gold : C.blue; ctx.fill()
  ctx.beginPath(); ctx.arc(110 * s, 200 * s, 26 * s, 0, Math.PI * 2); ctx.fillStyle = o.dark ? C.navy : '#fff'; ctx.fill()
  text(ctx, 'Your Brand', 200 * s, 175 * s, 54 * s, o.dark ? '#fff' : '#121630', 800)
  text(ctx, 'Kampala · Uganda', 202 * s, 238 * s, 26 * s, o.dark ? '#C8CEE6' : '#6E7699', 500)
  ctx.fillStyle = o.dark ? C.gold : C.blue; ctx.fillRect(0, h - 22 * s, w, 22 * s)
}

export const clapperFront: Painter = (ctx, w, h) => {
  const s = w / 800
  ctx.fillStyle = '#15161C'; ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4 * s
  ctx.strokeRect(24 * s, 24 * s, w - 48 * s, h - 48 * s)
  ;[200, 360].forEach(y => { ctx.beginPath(); ctx.moveTo(24 * s, y * s); ctx.lineTo(w - 24 * s, y * s); ctx.stroke() })
  ctx.beginPath(); ctx.moveTo(400 * s, 200 * s); ctx.lineTo(400 * s, h - 24 * s); ctx.stroke()
  text(ctx, 'PROD.', 50 * s, 70 * s, 36 * s, '#fff', 700); text(ctx, 'YOUR STORY', 50 * s, 140 * s, 64 * s, '#fff', 800)
  text(ctx, 'SCENE', 50 * s, 240 * s, 30 * s, '#fff', 700); text(ctx, '01', 190 * s, 300 * s, 70 * s, '#fff', 800, 'center')
  text(ctx, 'TAKE', 430 * s, 240 * s, 30 * s, '#fff', 700); text(ctx, '03', 590 * s, 300 * s, 70 * s, '#fff', 800, 'center')
  text(ctx, 'DIRECTOR', 50 * s, 410 * s, 28 * s, '#fff', 700); text(ctx, 'CAMERA', 430 * s, 410 * s, 28 * s, '#fff', 700)
}
export const stripes: Painter = (ctx, w, h) => {
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#15161C'
  const step = w / 7
  for (let i = -1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * step, h); ctx.lineTo(i * step + step / 2, h); ctx.lineTo(i * step + step, 0); ctx.lineTo(i * step + step / 2, 0); ctx.closePath(); ctx.fill() }
}
export const liveBadge: Painter = (ctx, w, h) => {
  rr(ctx, 4, 4, w - 8, h - 8, h * 0.28, C.red)
  ctx.beginPath(); ctx.arc(h * 0.5, h / 2, h * 0.14, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill()
  text(ctx, 'LIVE', h * 0.82, h / 2 + 2, h * 0.5, '#fff', 800)
}
export const label = (s: string, bg: string, fg = '#fff', round = 0.3): Painter => (ctx, w, h) => {
  rr(ctx, 2, 2, w - 4, h - 4, h * round, bg); text(ctx, s, w / 2, h / 2 + 2, h * 0.46, fg, 800, 'center')
}
export const gauge: Painter = (ctx, w, h) => {
  const cx = w / 2, cy = h * 0.58, r = w * 0.4
  ctx.beginPath(); ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx.fillStyle = '#10131F'; ctx.fill()
  const segs = [[C.red, Math.PI * 0.85, Math.PI * 1.25], [C.gold, Math.PI * 1.25, Math.PI * 1.6], [C.green, Math.PI * 1.6, Math.PI * 2.15]] as const
  segs.forEach(([c, a0, a1]) => { ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.strokeStyle = c; ctx.lineWidth = w * 0.07; ctx.stroke() })
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.85 + (i / 10) * Math.PI * 1.3
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78); ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68)
    ctx.strokeStyle = '#8E97AD'; ctx.lineWidth = w * 0.012; ctx.stroke()
  }
  text(ctx, 'FAST', cx, cy + r * 0.55, w * 0.08, C.green, 800, 'center')
}
export const serverFront: Painter = (ctx, w, h) => {
  ctx.fillStyle = '#12151F'; ctx.fillRect(0, 0, w, h)
  const u = h / 8
  for (let i = 0; i < 8; i++) {
    rr(ctx, w * 0.06, i * u + u * 0.1, w * 0.88, u * 0.8, 8, '#1C2131')
    for (let k = 0; k < 10; k++) ctx.fillRect(w * (0.12 + k * 0.045), i * u + u * 0.32, w * 0.025, u * 0.36)
    ctx.fillStyle = '#0B0D14'
    ;[C.green, i % 3 === 0 ? C.blueBright : C.green, i === 5 ? C.gold : C.green].forEach((c, k) => { ctx.beginPath(); ctx.arc(w * (0.72 + k * 0.07), i * u + u * 0.5, u * 0.09, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill() })
    ctx.fillStyle = '#0B0D14'
  }
}
export const wireframe = (kind: number): Painter => (ctx, w, h) => {
  const s = w / 400
  rr(ctx, 0, 0, w, h, 26 * s, 'rgba(236,239,246,0.96)')
  ctx.strokeStyle = C.blue; ctx.lineWidth = 3 * s; ctx.fillStyle = 'rgba(44,111,237,0.12)'
  rr(ctx, 24 * s, 24 * s, w - 48 * s, 40 * s, 8 * s); ctx.stroke()
  if (kind === 0) {
    rr(ctx, 24 * s, 90 * s, w - 48 * s, 200 * s, 12 * s); ctx.fill(); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(24 * s, 90 * s); ctx.lineTo(w - 24 * s, 290 * s); ctx.moveTo(w - 24 * s, 90 * s); ctx.lineTo(24 * s, 290 * s); ctx.stroke()
    bars(ctx, 24 * s, 320 * s, [300 * s, 240 * s, 280 * s], 14 * s, 18 * s, '#9DB6EA')
    rr(ctx, 24 * s, 440 * s, w - 48 * s, 60 * s, 30 * s, C.blue)
  } else {
    for (let i = 0; i < 5; i++) {
      const y = (96 + i * 84) * s
      ctx.beginPath(); ctx.arc(56 * s, y + 30 * s, 26 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
      bars(ctx, 98 * s, y + 14 * s, [220 * s, 150 * s], 12 * s, 12 * s, '#9DB6EA')
    }
  }
}
export const bookPage = (right: boolean): Painter => (ctx, w, h) => {
  const s = w / 500
  ctx.fillStyle = C.paper; ctx.fillRect(0, 0, w, h)
  const g = ctx.createLinearGradient(right ? 0 : w, 0, right ? 60 * s : w - 60 * s, 0)
  g.addColorStop(0, 'rgba(0,0,0,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
  if (!right) { text(ctx, 'Chapter 3', 50 * s, 70 * s, 34 * s, '#1A1F33', 800); landscape(ctx, 50 * s, 110 * s, 400 * s, 220 * s, C.blue, C.teal) }
  const y0 = right ? 60 : 370
  for (let i = 0; i < (right ? 16 : 8); i++) bars(ctx, 50 * s, (y0 + i * 34) * s, [(i % 5 === 4 ? 260 : 400) * s], 9 * s, 0, '#C9C3B6')
}
export const mugPrint: Painter = (ctx, w, h) => {
  ctx.fillStyle = '#F2F3F7'; ctx.fillRect(0, 0, w, h)
  text(ctx, 'Alffy', w * 0.25, h * 0.5, h * 0.34, C.blue, 800, 'center')
}
export const badge = (title: string, sub: string): Painter => (ctx, w, h) => {
  const s = w / 400
  rr(ctx, 0, 0, w, h, 26 * s, '#FFFFFF')
  ctx.fillStyle = C.blue; ctx.fillRect(0, 0, w, 120 * s)
  rr(ctx, 160 * s, 24 * s, 80 * s, 16 * s, 8 * s, '#0E1430')
  text(ctx, title, w / 2, 86 * s, 34 * s, '#fff', 800, 'center')
  ctx.beginPath(); ctx.arc(w / 2, 240 * s, 70 * s, 0, Math.PI * 2); ctx.fillStyle = '#DCE4F7'; ctx.fill()
  ctx.beginPath(); ctx.arc(w / 2, 222 * s, 28 * s, 0, Math.PI * 2); ctx.fillStyle = C.blue; ctx.fill()
  rr(ctx, w / 2 - 44 * s, 256 * s, 88 * s, 46 * s, 22 * s, C.blue)
  text(ctx, sub, w / 2, 360 * s, 30 * s, '#121630', 800, 'center')
  bars(ctx, 110 * s, 400 * s, [180 * s, 120 * s], 12 * s, 14 * s, '#C5CBDC')
}
export const chatDots: Painter = (ctx, w, h) => {
  rr(ctx, 0, 0, w, h, h * 0.4, '#FFFFFF')
  ;[0.3, 0.5, 0.7].forEach((x, i) => { ctx.beginPath(); ctx.arc(w * x, h / 2, h * 0.11, 0, Math.PI * 2); ctx.fillStyle = i === 1 ? C.blue : '#9DB6EA'; ctx.fill() })
}
export const envelopeFront: Painter = (ctx, w, h) => {
  ctx.fillStyle = '#F4F5FA'; ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = 'rgba(30,40,80,0.18)'; ctx.lineWidth = w * 0.006
  ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.42, h * 0.48); ctx.moveTo(w, h); ctx.lineTo(w * 0.58, h * 0.48); ctx.stroke()
  rr(ctx, w * 0.76, h * 0.1, w * 0.16, h * 0.26, 6, C.gold)
}
export const priceTag: Painter = (ctx, w, h) => {
  ctx.fillStyle = C.gold; ctx.fillRect(0, 0, w, h)
  text(ctx, 'UGX', w * 0.56, h * 0.5, h * 0.36, '#2A1F05', 800, 'center')
}
