/**
 * Shared helpers for the form API routes (contact, newsletter, audit).
 * CHG-2026-12-11-06 — escapes user input, validates fields, checks origin,
 * rejects honeypot submissions, and sends mail through one transport.
 * CHG-2026-12-12-11 — sender comes from SMTP_FROM (SMTP2GO logins are not addresses).
 * CHG-2026-12-13-01 — thank-you auto-replies, SMTP timeouts, diagnostic logging (no secrets).
 */
import nodemailer from 'nodemailer'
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

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null
function mailer() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Fail fast inside a serverless function instead of hanging until the platform timeout.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })
  }
  return transporter
}

/** Names of mail settings that are missing (values are never logged). CHG-2026-12-13-01 */
export function missingMailConfig(): string[] {
  return ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'].filter(k => !process.env[k])
}

function sender(name: string) {
  return `"${name.replace(/["\r\n]/g, '')}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`
}

/** Logs a mail failure with the SMTP details needed to diagnose it, without secrets. */
export function logMailError(label: string, err: unknown) {
  const e = err as { code?: string; command?: string; responseCode?: number; response?: string; message?: string }
  console.error(`[mail] ${label} failed`, JSON.stringify({
    code: e?.code, command: e?.command, responseCode: e?.responseCode,
    response: e?.response?.slice(0, 300), message: e?.message?.slice(0, 300), missing: missingMailConfig(),
  }))
}

/** Sends the internal notification to the team inbox (CONTACT_TO). */
export async function sendMail(opts: { fromName: string; subject: string; html: string; text: string; replyTo?: string }) {
  const to = process.env.CONTACT_TO || 'contact@alfinega.com'
  const info = await mailer().sendMail({
    // SMTP_FROM must be an address on a domain verified in the mail provider.
    from: sender(opts.fromName),
    to,
    replyTo: opts.replyTo,
    subject: opts.subject.replace(/[\r\n]+/g, ' ').slice(0, 180),
    html: opts.html,
    text: opts.text,
  })
  console.info('[mail] team notification sent', JSON.stringify({ messageId: info.messageId, response: String(info.response).slice(0, 120) }))
  return info
}

/**
 * Sends the automatic thank-you to the person who filled in the form.
 * Replies to it go to the team inbox. CHG-2026-12-13-01
 */
export async function sendAutoReply(opts: { to: string; subject: string; html: string; text: string }) {
  const info = await mailer().sendMail({
    from: sender('Alffy (Alfinega)'),
    to: opts.to,
    replyTo: process.env.CONTACT_TO || process.env.SMTP_FROM || 'contact@alfinega.com',
    subject: opts.subject.replace(/[\r\n]+/g, ' ').slice(0, 180),
    html: opts.html,
    text: opts.text,
    headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
  })
  console.info('[mail] auto-reply sent', JSON.stringify({ messageId: info.messageId, response: String(info.response).slice(0, 120) }))
  return info
}

/**
 * Sends the team notification and the visitor's thank-you together.
 * The request succeeds when the team notification is accepted; a failed thank-you is logged only.
 */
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

export async function deliver(label: string, team: Parameters<typeof sendMail>[0], reply: Parameters<typeof sendAutoReply>[0]) {
  const missing = missingMailConfig()
  if (missing.length) console.error(`[mail] ${label}: missing settings ${missing.join(', ')}`)
  const sendReply = autoReplyAllowed(reply.to)
  if (!sendReply) console.warn(`[mail] ${label}: auto-reply skipped (recipient limit reached)`)
  const [t, r] = await Promise.allSettled([sendMail(team), sendReply ? sendAutoReply(reply) : Promise.resolve(null)])
  if (r.status === 'rejected') logMailError(`${label} auto-reply`, r.reason)
  if (t.status === 'rejected') { logMailError(`${label} team notification`, t.reason); return false }
  return true
}

/** Renders label/value rows as a simple, escaped HTML table for the team inbox. */
export function rowsHtml(title: string, rows: [string, string][]): string {
  const tr = rows.map(([k, v]) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td>` +
    `<td style="padding:6px 0">${escapeHtml(v || '—').replace(/\n/g, '<br>')}</td></tr>`).join('')
  return `<h2 style="font-family:sans-serif">${escapeHtml(title)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${tr}</table>`
}

export const rowsText = (rows: [string, string][]) => rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n')
