/**
 * Thank-you emails sent to people who fill in a form on the site.
 * CHG-2026-12-13-01 — one template per form; each repeats what the person submitted.
 *
 * Email clients ignore most CSS, so the layout is a single table with inline styles,
 * a light background (dark-mode clients invert it themselves) and a plain-text twin.
 * Every user value goes through escapeHtml(); nothing they type becomes markup.
 */
import { escapeHtml } from '@/lib/api-utils'
import { SITE } from '@/lib/site'

type Row = [label: string, value: string]
type Email = { subject: string; html: string; text: string }

const BLUE = '#2C6FED'
const INK = '#14142B'
const MUTED = '#5A5A78'
const LINE = '#E4E4EF'

/** Long free text is shortened in the copy we send back, so the email stays readable. */
function clip(v: string, max = 1500) {
  return v.length > max ? `${v.slice(0, max)}…` : v
}

/**
 * Links typed into the free-text message are not repeated in the visitor's copy (the team copy keeps them),
 * so the form cannot be used to send someone a message with a link. CHG-2026-12-13-03
 */
function noLinks(v: string) {
  return v.replace(/\b(?:https?:\/\/|www\.)\S+/gi, '[link removed]')
    .replace(/(?<![@\w.-])[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,6}\/\S*/gi, '[link removed]')
    .replace(/(?<![@\w.-])[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|info|biz|xyz|top|ru|cn|io|co|ug|ke|tz|me|app|site|online|link|click|shop|ly|gl|gg|to|tk|cc|ws|ng|za|in|be)(?:\/\S*)?\b/gi, '[link removed]')
}

function rowsBlock(rows: Row[]) {
  const tr = rows.filter(([, v]) => v).map(([k, v]) =>
    `<tr><td style="padding:10px 14px;border-top:1px solid ${LINE};color:${MUTED};font-size:13px;vertical-align:top;white-space:nowrap;width:1%">${escapeHtml(k)}</td>` +
    `<td style="padding:10px 14px;border-top:1px solid ${LINE};color:${INK};font-size:14px;line-height:1.5">${escapeHtml(clip(v)).replace(/\n/g, '<br>')}</td></tr>`).join('')
  return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid ${LINE};border-radius:10px;border-collapse:separate;overflow:hidden">` +
    `<tr><td colspan="2" style="padding:10px 14px;background:#F5F7FF;color:${BLUE};font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700">What you sent us</td></tr>${tr}</table>`
}

function layout(o: { preheader: string; heading: string; paragraphs: string[]; rows: Row[]; next: string[] }) {
  const p = o.paragraphs.map(t => `<p style="margin:0 0 14px;color:${INK};font-size:15px;line-height:1.6">${t}</p>`).join('')
  const next = o.next.map(t => `<li style="margin:0 0 8px">${t}</li>`).join('')
  const wa = SITE.whatsappHref()
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>${escapeHtml(o.heading)}</title></head>
<body style="margin:0;padding:0;background:#F2F3F8;font-family:Segoe UI,Helvetica,Arial,sans-serif">
<span style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(o.preheader)}</span>
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#F2F3F8"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#05050B;padding:20px 28px"><a href="${SITE.url}" style="color:#ffffff;text-decoration:none;font-size:20px;font-weight:800;letter-spacing:-.01em">Alffy<span style="color:${BLUE}">.</span></a>
<span style="color:#8A8AAA;font-size:12px;padding-left:8px">Alfinega · Kampala</span></td></tr>
<tr><td style="padding:28px 28px 8px"><h1 style="margin:0 0 16px;color:${INK};font-size:22px;line-height:1.3">${escapeHtml(o.heading)}</h1>${p}</td></tr>
<tr><td style="padding:4px 28px 8px">${rowsBlock(o.rows)}</td></tr>
<tr><td style="padding:20px 28px 4px"><p style="margin:0 0 8px;color:${INK};font-size:15px;font-weight:700">What happens next</p><ol style="margin:0 0 8px;padding-left:20px;color:${INK};font-size:14px;line-height:1.6">${next}</ol></td></tr>
<tr><td style="padding:12px 28px 28px"><a href="${wa}" style="display:inline-block;background:#128C7E;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:12px 20px;border-radius:8px">Chat with us on WhatsApp</a>
<p style="margin:16px 0 0;color:${MUTED};font-size:13px;line-height:1.6">Or reply to this email — it reaches our team directly. Phone: <a href="tel:${SITE.phoneE164}" style="color:${BLUE}">${SITE.phoneDisplay}</a></p></td></tr>
<tr><td style="padding:16px 28px;background:#F7F7FB;color:${MUTED};font-size:12px;line-height:1.6">${SITE.name} · ${SITE.locality}, Uganda · <a href="${SITE.url}" style="color:${BLUE}">alffy.alfinega.com</a><br>
You are receiving this one-time message because this address was entered in a form on our website. If that was not you, ignore this email; we will not contact you again.</td></tr>
</table></td></tr></table></body></html>`
}

function textVersion(heading: string, paragraphs: string[], rows: Row[], next: string[]) {
  const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  return [
    heading, '', ...paragraphs.map(strip), '',
    'WHAT YOU SENT US', ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${clip(v)}`), '',
    'WHAT HAPPENS NEXT', ...next.map((t, i) => `${i + 1}. ${strip(t)}`), '',
    `WhatsApp: ${SITE.whatsappHref()}`, `Phone: ${SITE.phoneDisplay}`, `Web: ${SITE.url}`, '',
    'You are receiving this one-time message because this address was entered in a form on our website. If that was not you, ignore this email.',
  ].join('\n')
}

function build(subject: string, o: Parameters<typeof layout>[0]): Email {
  return { subject, html: layout(o), text: textVersion(o.heading, o.paragraphs, o.rows, o.next) }
}

/** Contact / project enquiry form (/contact). */
export function contactThankYou(d: { name: string; email: string; phone: string; service: string; budget: string; message: string }): Email {
  const first = escapeHtml(noLinks(d.name).split(/\s+/)[0] || 'there')
  const topic = d.service && d.service !== 'Not sure yet' ? escapeHtml(d.service.toLowerCase()) : 'your project'
  return build(`Thanks, we've received your enquiry — ${SITE.shortName}`, {
    preheader: 'We reply within one working day.',
    heading: `Thank you, ${noLinks(d.name).split(/\s+/)[0] || 'there'}. We've got your enquiry.`,
    paragraphs: [
      `Hi ${first}, thanks for getting in touch about ${topic}. Your message is with our team and we'll reply within one working day.`,
      'Below is a copy of what you sent, so you have it for your records.',
    ],
    rows: [['Name', noLinks(d.name)], ['Email', d.email], ['Phone / WhatsApp', d.phone], ['Service', d.service], ['Budget', d.budget], ['Message', noLinks(d.message)]],
    next: [
      'We read your message and check what you need.',
      'We reply with questions or a short call to understand the project.',
      'You get a clear proposal with a fixed quote in UGX — no surprises.',
    ],
  })
}

/** Newsletter sign-up (footer and blog). */
export function newsletterThankYou(d: { email: string; date: string }): Email {
  return build(`You're subscribed to the ${SITE.shortName} newsletter`, {
    preheader: 'One useful email a month. No spam.',
    heading: "Thanks for subscribing — you're on the list.",
    paragraphs: [
      'Thank you for joining the Alffy newsletter. Once a month we send practical tips on websites, SEO, branding and digital marketing for businesses in Uganda and East Africa.',
      "No spam, and you can ask us to remove you at any time by replying to this email.",
    ],
    rows: [['Email', d.email], ['Subscribed', d.date]],
    next: [
      'Your first issue arrives with our next monthly send.',
      `Meanwhile, read our latest articles at <a href="${SITE.url}/blog" style="color:${BLUE}">alffy.alfinega.com/blog</a>.`,
      'Have a project in mind? Reply to this email or WhatsApp us.',
    ],
  })
}

/** Free website audit request (homepage). */
export function auditThankYou(d: { website: string; email: string; whatsapp: string; date: string }): Email {
  return build(`We've received your free website audit request — ${SITE.shortName}`, {
    preheader: 'Your short list of fixes is on its way.',
    heading: "Thank you — your free audit request is in.",
    paragraphs: [
      `Thanks for asking us to review <strong>${escapeHtml(d.website)}</strong>. We'll check it and send you a short list of fixes, ranked by impact. No pitch, no invoice.`,
      'Here is a copy of the details you gave us.',
    ],
    rows: [['Website', d.website], ['Email', d.email], ['WhatsApp', d.whatsapp], ['Requested', d.date]],
    next: [
      'We test mobile speed and Core Web Vitals.',
      'We check how the site appears on Google Search and Google Maps.',
      'We review design, trust signals and how easy it is to contact you, then email you the results.',
    ],
  })
}
