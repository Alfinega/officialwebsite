#!/usr/bin/env node
/**
 * Self-hosted portfolio screenshot tool — CHG-2026-12-12-03.
 *
 * Photographs every project in content/projects.json with headless Chrome (no
 * third-party screenshot API) and writes:
 *   public/work/<slug>.webp          desktop, 1440×900 viewport → 1280×800
 *   public/work/<slug>-mobile.webp   phone,   390×844 viewport  → 390×844
 *   public/work/manifest.json        what was captured, when, and any failures
 *
 * Runs in .github/workflows/screenshots.yml (weekly, on demand, and when the project
 * list changes). Locally:  CHROME=/path/to/chrome node scripts/screenshots/capture.mjs
 * Needs puppeteer-core and sharp (the workflow installs them without touching package.json).
 *
 * A project with "hidePhotos": true is photographed without its photos and videos, and never
 * unattended on the live branch.
 *
 * A failed capture keeps the previous screenshot, so a site that is briefly down never
 * blanks its card.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer-core'
import sharp from 'sharp'

const ROOT = process.cwd()
const OUT = path.join(ROOT, 'public/work')
const CHROME = process.env.CHROME || '/usr/bin/google-chrome'
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean)

const { projects } = JSON.parse(await fs.readFile(path.join(ROOT, 'content/projects.json'), 'utf8'))
const manifestPath = path.join(OUT, 'manifest.json')
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8').catch(() => '{"shots":{}}'))
manifest.shots ||= {}

const sleep = ms => new Promise(r => setTimeout(r, ms))

// Hide things that should never be in a portfolio shot: cookie banners, chat widgets, preloaders.
const HIDE_CSS = `
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [class*="preloader" i], [id*="preloader" i], [class*="loader-wrapper" i],
  iframe[src*="tawk"], iframe[src*="crisp"], [class*="whatsapp-float" i], .vercel-toolbar
  { display: none !important; }
  html { scroll-behavior: auto !important; }
  *, *::before, *::after { animation-delay: 0s !important; animation-duration: 0s !important; transition: none !important; }
`

async function shoot(browser, p, { width, height, mobile }) {
  const page = await browser.newPage()
  page.on('pageerror', e => console.log(`  ${p.slug} page error: ${String(e.message || e).slice(0, 300)}`))
  await page.setViewport({ width, height, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile })
  if (mobile) await page.setUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36')
  const res = await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 60000 })
  if (!res || res.status() >= 400) throw new Error(`HTTP ${res ? res.status() : 'no response'}`)
  await page.addStyleTag({ content: HIDE_CSS })
  // Trigger lazy images and scroll-reveal effects, then return to the top
  await page.evaluate(async () => {
    for (let y = 0; y < Math.min(document.body.scrollHeight, 6000); y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)) }
    window.scrollTo(0, 0)
  })
  await page.evaluate(() => document.fonts && document.fonts.ready)
  await sleep(2500)
  // Never publish a picture of a crashed page: failing here keeps the previous screenshot
  const crashed = await page.evaluate(() => /something went wrong|application error/i.test((document.body.innerText || '').slice(0, 300)))
  if (crashed) throw new Error('page shows an error screen')
  // Sites whose photos show children (hidePhotos in projects.json): only the logo in the header
  // stays. Anything still visible after hiding fails the capture, so no face is ever published.
  if (p.hidePhotos) {
    await page.addStyleTag({ content: 'img:not(header img), picture:not(header picture), video, iframe { visibility: hidden !important; }' })
    const left = await page.evaluate(() => {
      for (const el of document.querySelectorAll('body, body *')) {
        for (const pseudo of [null, '::before', '::after']) {
          if (!getComputedStyle(el, pseudo).backgroundImage.includes('url(')) continue
          if (pseudo) return `background picture on ${el.className || el.tagName}${pseudo}`
          el.style.setProperty('background-image', 'none', 'important')
        }
      }
      const seen = [...document.querySelectorAll('img, video, iframe')].filter(el => {
        const r = el.getBoundingClientRect()
        const small = el.closest('header') && r.width <= 120 && r.height <= 120
        return !small && r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'
      })
      return seen.length ? `${seen.length} photo(s) still visible` : ''
    })
    if (left) throw new Error(`hidePhotos: ${left}`)
  }
  const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height } })
  await page.close()
  return png
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--font-render-hinting=none',
    // GitHub's runners have no GPU: render WebGL in software so 3D sites do not fail
    '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
})

let ok = 0, failed = 0
const now = new Date().toISOString()
for (const p of projects) {
  if (ONLY.length && !ONLY.includes(p.slug)) continue
  // A hidePhotos picture goes live only after someone has looked at it: on the live branch the
  // site is skipped unless it is named by hand. Capture it on a branch, check it, then merge.
  if (p.hidePhotos && process.env.GITHUB_REF_NAME === 'alffy' && !ONLY.includes(p.slug)) {
    console.log(`– ${p.slug}: skipped on the live branch (hidePhotos)`)
    continue
  }
  try {
    const desk = await shoot(browser, p, { width: 1440, height: 900, mobile: false })
    const mob = await shoot(browser, p, { width: 390, height: 844, mobile: true })
    await sharp(desk).resize(1280, 800).webp({ quality: 80 }).toFile(path.join(OUT, `${p.slug}.webp`))
    await sharp(mob).resize(390, 844).webp({ quality: 80 }).toFile(path.join(OUT, `${p.slug}-mobile.webp`))
    manifest.shots[p.slug] = { ok: true, desktop: `/work/${p.slug}.webp`, mobile: `/work/${p.slug}-mobile.webp`, capturedAt: now, url: p.url }
    ok++
    console.log(`✓ ${p.slug}`)
  } catch (e) {
    failed++
    const prev = manifest.shots[p.slug] || {}
    manifest.shots[p.slug] = { ...prev, lastError: String(e.message || e).slice(0, 200), lastAttempt: now, url: p.url }
    console.log(`✗ ${p.slug}: ${e.message || e}`)
  }
}
await browser.close()
manifest.capturedAt = now
await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
console.log(`Done: ${ok} captured, ${failed} failed`)
if (ok === 0 && failed > 0) process.exit(1)
