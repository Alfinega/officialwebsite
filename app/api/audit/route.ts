import type { NextRequest } from 'next/server'
import { readForm, clean, isEmail, deliver, rowsHtml, rowsText, json } from '@/lib/api-utils'
import { auditThankYou } from '@/lib/email-templates'
import { kampalaTime } from '@/lib/time'

/**
 * Free website audit request — CHG-2026-12-11-07.
 * Previously the homepage audit form posted to /api/newsletter, so requests arrived
 * as "New newsletter subscriber" with no website address to audit.
 */
export async function POST(req: NextRequest) {
  const r = await readForm(req)
  if ('res' in r) return r.res
  const email = clean(r.body.email, 254)
  let site = clean(r.body.website, 300)
  const whatsapp = clean(r.body.whatsapp, 40)

  const fields: Record<string, string> = {}
  if (!isEmail(email)) fields.email = 'Please enter a valid email address.'
  if (site && !/^https?:\/\//i.test(site)) site = `https://${site}`
  try { if (site) new URL(site); else fields.website = 'Please enter your website address.' } catch { fields.website = 'That does not look like a web address.' }
  if (Object.keys(fields).length) return json({ error: 'Please check the highlighted fields.', fields }, 400)

  const date = kampalaTime()
  const rows: [string, string][] = [['Website', site], ['Email', email], ['WhatsApp', whatsapp], ['Requested', date]]
  // CHG-2026-12-13-01 — team notification + thank-you to the requester.
  const ok = await deliver('audit',
    { fromName: 'Alffy Website', replyTo: email, subject: `Free audit request: ${site}`, html: rowsHtml('Free website audit request', rows), text: rowsText(rows) },
    { to: email, ...auditThankYou({ website: site, email, whatsapp, date }) })
  if (ok) return json({ success: true })
  return json({ error: 'We could not send your request. Please WhatsApp us instead.' }, 502)
}
