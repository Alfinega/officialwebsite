/**
 * Blog content system — CHG-2026-12-12-06.
 *
 * Posts are Markdown files in content/blog/<slug>.md with a small front-matter block:
 *
 *   ---
 *   title: How much does a website cost in Uganda in 2026?
 *   description: One or two sentences for Google and social previews (≤ 160 characters).
 *   date: 2026-12-12
 *   updated: 2026-12-12            (optional)
 *   category: Web Design           (one of CATEGORIES below)
 *   tags: [pricing, small business]
 *   featured: true                 (optional — pins the post to the top of /blog)
 *   ---
 *
 * Everything is read at build time (static generation), so no file access happens at
 * runtime. Reading time, the table of contents and heading anchors are generated.
 */
import fs from 'node:fs'
import path from 'node:path'
import { Marked, type Tokens } from 'marked'
import type { SceneVariant } from '@/components/3d/BabylonHero'

const DIR = path.join(process.cwd(), 'content/blog')

export const CATEGORIES = ['Web Design', 'App Design', 'SEO', 'Marketing', 'Branding', 'Security', 'Media', 'Business'] as const
export type Category = (typeof CATEGORIES)[number]

export type PostMeta = {
  slug: string
  title: string
  description: string
  date: string
  updated?: string
  category: Category
  tags: string[]
  featured?: boolean
  minutes: number
  words: number
}
export type Heading = { id: string; text: string; level: 2 | 3 }
export type Post = PostMeta & { html: string; headings: Heading[] }

/** Articles whose subject has a more specific 3D scene than their category (CHG-2026-12-12-10) */
export const SCENE_BY_SLUG: Record<string, SceneVariant> = {
  'core-web-vitals-guide': 'blog-vitals',
  'nextjs-vs-wordpress-africa': 'blog-nextjs',
  'design-systems-explained': 'blog-branding',
  'live-streaming-event-checklist-uganda': 'svc-event',
  'architectural-visualisation-pre-sell-property': 'svc-archviz',
  'local-seo-kampala': 'blog-seo',
  'google-business-profile-guide-uganda': 'blog-seo',
  'mobile-money-payments-website': 'blog-app',
  'website-cost-uganda-2026': 'pricing',
  'uganda-data-protection-act-website': 'legal-data',
}

/** Which 3D scene and service each category maps to */
export const CATEGORY_META: Record<Category, { scene: SceneVariant; service: { href: string; label: string; pitch: string } }> = {
  'Web Design': { scene: 'blog-website', service: { href: '/services/web-design', label: 'Web Design & Development', pitch: 'Fast, mobile-first websites from UGX 1,000,000, delivered in 7 days.' } },
  'App Design': { scene: 'blog-app', service: { href: '/services/app-design', label: 'Web, Mobile & Desktop App Design', pitch: 'Research, prototypes and developer-ready designs for web, Android, iOS and desktop apps.' } },
  SEO: { scene: 'blog-seo', service: { href: '/services/seo-marketing', label: 'SEO & Digital Marketing', pitch: 'Monthly SEO campaigns for Ugandan businesses from UGX 450,000.' } },
  Marketing: { scene: 'blog-ads', service: { href: '/services/seo-marketing', label: 'SEO & Digital Marketing', pitch: 'Campaigns that bring enquiries, measured every month.' } },
  Branding: { scene: 'blog-branding', service: { href: '/services/branding-design', label: 'Branding & Graphic Design', pitch: 'Complete brand identities with guidelines, from UGX 600,000.' } },
  Security: { scene: 'blog-security', service: { href: '/services/cybersecurity-data', label: 'Cybersecurity & Data Services', pitch: 'Security audits, hardening and data management for growing businesses.' } },
  Media: { scene: 'blog-media', service: { href: '/services/media-production', label: 'Video, Animation & Image Editing', pitch: 'Video, motion graphics and photo editing that make your work look its best.' } },
  Business: { scene: 'blog-website', service: { href: '/contact', label: 'Talk to Alffy', pitch: 'Not sure where to start? Tell us about your business and we will suggest the next step.' } },
}

// ── Front matter ─────────────────────────────────────────────────────────────
function parseFrontMatter(src: string, file: string): { data: Record<string, string | string[] | boolean>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(src)
  if (!m) throw new Error(`${file}: missing front matter`)
  const data: Record<string, string | string[] | boolean> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z]+):\s*(.*)$/.exec(line.trim())
    if (!kv) continue
    const [, k, raw] = kv
    const v = raw.trim()
    if (v.startsWith('[') && v.endsWith(']')) data[k] = v.slice(1, -1).split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean)
    else if (v === 'true' || v === 'false') data[k] = v === 'true'
    else data[k] = v.replace(/^["']|["']$/g, '')
  }
  return { data, body: m[2] }
}

const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 64)

function render(body: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = []
  const used = new Set<string>()
  const marked = new Marked({ gfm: true })
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens)
        if (depth !== 2 && depth !== 3) return `<h${depth}>${inner}</h${depth}>\n`
        let id = slugify(text) || 'section'
        while (used.has(id)) id += '-2'
        used.add(id)
        headings.push({ id, text: text.replace(/[*_`]/g, ''), level: depth as 2 | 3 })
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${depth}>\n`
      },
      link({ href, title, text }: Tokens.Link) {
        const external = /^https?:\/\//.test(href) && !href.startsWith('https://alffy.alfinega.com')
        const t = title ? ` title="${title}"` : ''
        return external
          ? `<a href="${href}"${t} target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}"${t}>${text}</a>`
      },
      checkbox({ checked }: Tokens.Checkbox) {
        // A checklist in an article is reading material, not a form: render a visual box
        return `<span class="task-box" data-checked="${checked}" aria-hidden="true"></span>`
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const cell = (c: Tokens.TableCell, tag: 'th' | 'td') => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`
        const head = `<tr>${token.header.map(c => cell(c, 'th')).join('')}</tr>`
        const rows = token.rows.map(r => `<tr>${r.map(c => cell(c, 'td')).join('')}</tr>`).join('')
        return `<div class="table-wrap" tabindex="0"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>\n`
      },
    },
  })
  const html = marked.parse(body, { async: false }) as string
  return { html, headings }
}

// ── Loading (memoised per build) ─────────────────────────────────────────────
let cache: Post[] | null = null

function load(): Post[] {
  if (cache) return cache
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => f.endsWith('.md')) : []
  const posts = files.map(f => {
    const slug = f.replace(/\.md$/, '')
    const { data, body } = parseFrontMatter(fs.readFileSync(path.join(DIR, f), 'utf8'), f)
    for (const k of ['title', 'description', 'date', 'category']) if (!data[k]) throw new Error(`${f}: front matter needs "${k}"`)
    if (!CATEGORIES.includes(data.category as Category)) throw new Error(`${f}: unknown category "${data.category}"`)
    const words = body.replace(/[#>*_`|\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length
    const { html, headings } = render(body)
    return {
      slug,
      title: String(data.title),
      description: String(data.description),
      date: String(data.date),
      updated: data.updated ? String(data.updated) : undefined,
      category: data.category as Category,
      tags: Array.isArray(data.tags) ? data.tags : [],
      featured: data.featured === true,
      words,
      minutes: Math.max(2, Math.round(words / 220)),
      html,
      headings,
    } satisfies Post
  })
  posts.sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date) || b.date.localeCompare(a.date))
  cache = posts
  return posts
}

const toMeta = ({ html: _h, headings: _hd, ...m }: Post): PostMeta => m

export function getAllPosts(): PostMeta[] { return load().map(toMeta) }
export function getPost(slug: string): Post | undefined { return load().find(p => p.slug === slug) }

export function getRelated(slug: string, n = 3): PostMeta[] {
  const all = load()
  const me = all.find(p => p.slug === slug)
  if (!me) return []
  const score = (p: Post) => (p.category === me.category ? 3 : 0) + p.tags.filter(t => me.tags.includes(t)).length
  return all.filter(p => p.slug !== slug).sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date)).slice(0, n).map(toMeta)
}

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
