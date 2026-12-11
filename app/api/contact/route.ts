import type { NextRequest } from 'next/server'
import { readForm, clean, isEmail, sendMail, rowsHtml, rowsText, json } from '@/lib/api-utils'

export async function POST(req: NextRequest) {
  const r = await readForm(req)
  if ('res' in r) return r.res
  const b = r.body
  const name = clean(b.name, 100)
  const email = clean(b.email, 254)
  const phone = clean(b.phone, 40)
  const service = clean(b.service, 80)
  const budget = clean(b.budget, 60)
  const message = clean(b.message, 4000, true)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!isEmail(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please tell us a little about your project (at least 10 characters).'
  if (Object.keys(errors).length) return json({ error: 'Please check the highlighted fields.', fields: errors }, 400)

  const rows: [string, string][] = [['Name', name], ['Email', email], ['Phone / WhatsApp', phone], ['Service', service], ['Budget', budget], ['Message', message]]
  try {
    await sendMail({
      fromName: 'Alffy Website',
      replyTo: email,
      subject: `New enquiry from ${name} — ${service || 'General'}`,
      html: rowsHtml('New contact form enquiry', rows),
      text: rowsText(rows),
    })
    return json({ success: true })
  } catch (err) {
    console.error('Contact email error:', err)
    return json({ error: 'We could not send your message. Please email or WhatsApp us instead.' }, 502)
  }
}
