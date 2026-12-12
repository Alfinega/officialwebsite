import type { NextRequest } from 'next/server'
import { readForm, clean, isEmail, sendMail, rowsHtml, rowsText, json } from '@/lib/api-utils'

export async function POST(req: NextRequest) {
  const r = await readForm(req)
  if ('res' in r) return r.res
  const email = clean(r.body.email, 254)
  if (!isEmail(email)) return json({ error: 'Please enter a valid email address.' }, 400)

  const rows: [string, string][] = [['Email', email], ['Date', new Date().toISOString()]]
  try {
    await sendMail({ fromName: 'Alffy Newsletter', subject: `New newsletter subscriber: ${email}`, html: rowsHtml('New newsletter subscriber', rows), text: rowsText(rows) })
    return json({ success: true })
  } catch (err) {
    console.error('Newsletter email error:', err)
    return json({ error: 'Subscription failed. Please try again later.' }, 502)
  }
}
