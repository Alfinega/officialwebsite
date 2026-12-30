/**
 * Portfolio data — one list used by the homepage preview, /portfolio and /portfolio/web-design.
 * Source: content/projects.json (edit there).
 *
 * Screenshots: .github/workflows/screenshots.yml runs headless Chrome on GitHub's servers
 * (weekly, on demand, and whenever content/projects.json changes), photographs every live
 * site and commits public/work/<slug>.webp, <slug>-mobile.webp and public/work/manifest.json.
 * No third-party screenshot API is involved. Until a shot exists, the card draws a
 * browser-frame preview from the project's name and accent colour.
 */
import data from '@/content/projects.json'
import manifest from '@/public/work/manifest.json'

export type Project = {
  slug: string
  name: string
  url: string
  sector: string
  location: string
  desc: string
  accent: string
  featured?: boolean
  /** Alffy's own project, not client work: shown as a card but left out of CLIENT_COUNT */
  own?: boolean
  /** The screenshot tool leaves every photo and video out of this site's picture (children's faces) */
  hidePhotos?: boolean
  tags: string[]
  /** Desktop screenshot (1440×900 viewport), set automatically from the manifest */
  image?: string
  /** Phone screenshot (390×844 viewport) */
  mobileImage?: string
  capturedAt?: string
}

type Shot = { desktop?: string; mobile?: string; capturedAt?: string; ok?: boolean }
const shots = (manifest as { shots: Record<string, Shot> }).shots || {}

export const PROJECTS: Project[] = (data.projects as Project[]).map(p => {
  const s = shots[p.slug]
  return s?.ok ? { ...p, image: s.desktop, mobileImage: s.mobile, capturedAt: s.capturedAt } : p
})

export const CLIENT_COUNT = PROJECTS.filter(p => !p.own).length
export const SHOTS_CAPTURED_AT = (manifest as { capturedAt: string | null }).capturedAt

export const hostOf = (url: string) => { try { return new URL(url).host } catch { return url } }
