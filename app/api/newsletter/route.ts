import type { NextRequest } from 'next/server'
import { readForm, clean, isEmail, deliver, rowsHtml, rowsText, json } from '@/lib/api-utils'
import { newsletterThankYou } from '@/lib/email-templates'
import { kampalaTime } from '@/lib/time'

export async function POST(req: NextRequest) {
  const r = await readForm(req)
  if ('res' in r) return r.res
  const email = clean(r.body.email, 254)
  if (!isEmail(email)) return json({ error: 'Please enter a valid email address.' }, 400)

  const date = kampalaTime()
  const rows: [string, string][] = [['Email', email], ['Date', date]]
  // CHG-2026-12-13-01 — team notification + welcome email to the subscriber.
  const ok = await deliver('newsletter',
    { fromName: 'Alffy Newsletter', replyTo: email, subject: `New newsletter subscriber: ${email}`, html: rowsHtml('New newsletter subscriber', rows), text: rowsText(rows) },
    { to: email, ...newsletterThankYou({ email, date }) })
  if (ok) return json({ success: true })
  return json({ error: 'Subscription failed. Please try again later.' }, 502)
}
