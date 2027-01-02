/**
 * Shared helpers for the form API routes (contact, newsletter, audit).
 * CHG-2026-12-11-06 — escapes user input, validates fields, checks origin,
 * rejects honeypot submissions, and sends mail through one transport.
 * CHG-2026-12-12-11 — sender comes from SMTP_FROM (SMTP2GO logins are not addresses).
 * CHG-2026-12-13-01 — thank-you auto-replies, SMTP timeouts, diagnostic logging (no secrets).
 * CHG-2027-01-02-03 — SMTP replaced by the mail sender on the company hosting (hosting/site-mail).
 */
import { getVercelOidcToken } from '@vercel/oidc'
import { NextResponse } from 'next/server'

const RATE_LIMIT = 6
const WINDOW_MS = 60_000
const MAX_BODY_BYTES = 10_000

// Best-effort, per-instance limiter. Pair with a Vercel Firewall rate-limit rule
// on /api/* for a limit that holds across instances (see brain/RISKS.md R-07).
const hits = new Map<string, { count: number; resetAt: number }>()

export function clientIp(req: Request): string {
  // Vercel overwrites x-forwarded-for; take the first address in the list.
  return (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
}

export function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (now > v.resetAt) hits.delete(k)
  const entry = hits.get(ip)
  if (!entry || now > entry.resetAt) { hits.set(ip, { count: 1, resetAt: now + WINDOW_MS }); return true }
  if (entry.count >= RATE_LIMIT) return false
  entry.count++
  return true
}

const ALLOWED_ORIGINS = ['https://alffy.alfinega.com', 'http://localhost:3000']

export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return false
  if (ALLOWED_ORIGINS.includes(origin)) return true
  // Vercel preview deployments of this project
  try { return new URL(origin).hostname.endsWith('.vercel.app') && process.env.VERCEL_ENV !== 'production' } catch { return false }
}

export function bodyTooLarge(body: string): boolean {
  return new TextEncoder().encode(body).length > MAX_BODY_BYTES
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

/** Trim, drop control characters (incl. CR/LF unless multiline), and cap length. */
export function clean(v: unknown, max: number, multiline = false): string {
  if (typeof v !== 'string') return ''
  const s = multiline ? v.replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, '') : v.replace(/[\u0000-\u001F\u007F]/g, ' ')
  return s.trim().slice(0, max)
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
export function isEmail(s: string): boolean {
  return s.length <= 254 && EMAIL_RE.test(s)
}

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status })

/**
 * Common request guard. Returns either the parsed body or a ready error response.
 * Honeypot: the forms include a hidden `company_website` field that people never see;
 * bots fill it. Those requests get a fake success so the bot learns nothing.
 */
export async function readForm(req: Request): Promise<{ body: Record<string, unknown> } | { res: NextResponse }> {
  if (!isAllowedOrigin(req)) return { res: json({ error: 'Forbidden' }, 403) }
  if (!checkRateLimit(clientIp(req))) return { res: json({ error: 'Too many requests. Please wait a minute and try again.' }, 429) }
  const raw = await req.text()
  if (bodyTooLarge(raw)) return { res: json({ error: 'Message is too long.' }, 413) }
  let body: Record<string, unknown>
  try { body = JSON.parse(raw) } catch { return { res: json({ error: 'Invalid request.' }, 400) } }
  if (!body || typeof body !== 'object') return { res: json({ error: 'Invalid request.' }, 400) }
  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') return { res: json({ success: true }) }
  return { body }
}

// CHG-2027-01-02-03 — the mail sender in hosting/site-mail, on the company hosting. There is no password:
// each request carries a short-lived token that Vercel signs for this project's live site. Previews get a
// token for "preview", which the sender refuses, so only alffy.alfinega.com can send.
const MAIL_URL = 'https://api.alfinega.com/site-mail/index.php'
const MAIL_AUDIENCE = 'https://api.alfinega.com/site-mail'

type Content = { subject: string; html: string; text: string }

/** Hands both messages to the mail sender. Throws unless it has accepted the team notification. */
async function postMail(form: string, visitor: string, team: Content, reply: Content | null): Promise<string> {
  const signal = AbortSignal.timeout(25_000)
  const token = await getVercelOidcToken({ audience: MAIL_AUDIENCE, signal })
  const res = await fetch(MAIL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Site-Token': token },
    body: JSON.stringify({ form, visitor, team, reply }),
    cache: 'no-store',
    redirect: 'error',
    signal,
  })
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; reply?: string } | null
  if (!res.ok || data?.ok !== true) throw new Error(`mail sender answered ${res.status} ${data?.error ?? 'without JSON'}`)
  return data.reply ?? 'unknown'
}

// CHG-2026-12-13-03 — at most 3 thank-yous per recipient per hour (per instance), so the forms
// cannot be used to flood someone else's inbox. The team notification is always sent.
const AUTO_REPLY_LIMIT = 3
const AUTO_REPLY_WINDOW_MS = 60 * 60_000
const replies = new Map<string, { count: number; resetAt: number }>()
export function autoReplyAllowed(to: string): boolean {
  const key = to.trim().toLowerCase(); const now = Date.now()
  if (replies.size > 5000) for (const [k, v] of replies) if (now > v.resetAt) replies.delete(k)
  const e = replies.get(key)
  if (!e || now > e.resetAt) { replies.set(key, { count: 1, resetAt: now + AUTO_REPLY_WINDOW_MS }); return true }
  if (e.count >= AUTO_REPLY_LIMIT) return false
  e.count++; return true
}

/**
 * Sends the team notification and the visitor's thank-you.
 * The request succeeds when the team notification is accepted; a failed thank-you is logged only.
 * The sender fixes both "from" names and the team inbox, and answers to the thank-you reach that inbox.
 */
export async function deliver(form: 'contact' | 'audit' | 'newsletter', team: Content & { replyTo: string }, reply: Content): Promise<boolean> {
  const visitor = team.replyTo
  const sendReply = autoReplyAllowed(visitor)
  if (!sendReply) console.warn(`[mail] ${form}: auto-reply skipped (recipient limit reached)`)
  const pick = ({ subject, html, text }: Content): Content => ({ subject, html, text })
  try {
    const status = await postMail(form, visitor, pick(team), sendReply ? pick(reply) : null)
    if (sendReply && status !== 'sent') console.error(`[mail] ${form}: auto-reply ${status}`)
    console.info(`[mail] ${form}: team notification accepted, auto-reply ${status}`)
    return true
  } catch (err) {
    // Only the reason is logged, never what the visitor wrote.
    console.error(`[mail] ${form}: failed`, err instanceof Error ? `${err.name}: ${err.message.slice(0, 300)}` : 'unknown error')
    return false
  }
}

/** Renders label/value rows as a simple, escaped HTML table for the team inbox. */
export function rowsHtml(title: string, rows: [string, string][]): string {
  const tr = rows.map(([k, v]) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td>` +
    `<td style="padding:6px 0">${escapeHtml(v || '—').replace(/\n/g, '<br>')}</td></tr>`).join('')
  return `<h2 style="font-family:sans-serif">${escapeHtml(title)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${tr}</table>`
}

export const rowsText = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')
