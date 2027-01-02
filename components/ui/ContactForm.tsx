'use client'

/**
 * ContactForm — CHG-2026-12-11-07
 * Labelled fields, responsive two-column layout (one column under 560px),
 * 16px inputs (no iOS zoom), inline errors announced to screen readers,
 * a phone/WhatsApp field, a honeypot, and GA4 lead tracking via useSubmit.
 * CHG-2027-01-02-01: opened from a price card (/contact?package=<slug>), it fills in the
 * service, the budget and the first line of the message. The visitor can change all three.
 */
import { useEffect, useId, useState } from 'react'
import { useSubmit } from '@/lib/use-submit'
import { SITE } from '@/lib/site'
import { findPackage, packageMessage } from '@/lib/packages'

const SERVICES = [
  'Website design & development', 'Web, mobile or desktop app design', 'SEO & digital marketing', 'Branding & graphic design',
  'Video, animation & image editing', 'Event coverage & live streaming', 'Architectural visualisation', 'Cybersecurity & data services',
  'Not sure yet',
]
// Ranges line up with the packages on /pricing
const BUDGETS = [
  'Under UGX 1,000,000', 'UGX 1,000,000 – 2,500,000', 'UGX 2,500,000 – 5,000,000', 'UGX 5,000,000+', "Not sure — let's discuss",
]

type Form = { name: string; email: string; phone: string; service: string; budget: string; message: string; company_website: string }

export default function ContactForm() {
  const id = useId()
  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', service: '', budget: '', message: '', company_website: '' })
  const { status, error, fields, submit, reset } = useSubmit('/api/contact', 'contact')

  // Read from the address in an effect, not useSearchParams, so the page stays fully static.
  useEffect(() => {
    const p = findPackage(new URLSearchParams(window.location.search).get('package'))
    if (p) setForm(f => f.message ? f : ({ ...f, service: p.service, budget: p.budget ?? '', message: packageMessage(p) }))
  }, [])

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }))

  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); void submit(form) }

  if (status === 'success') return (
    <div role="status" style={{ padding: '32px 28px', border: '1px solid rgba(44,111,237,0.3)', borderRadius: 16, background: 'rgba(44,111,237,0.06)' }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(44,111,237,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10l4 4 8-8" stroke="var(--blue-bright)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <h3 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 22, color: '#fff', marginBottom: 8 }}>Message sent.</h3>
      <p style={{ fontSize: 16, color: 'var(--text-soft)', lineHeight: 1.6 }}>
        Thanks, {form.name.split(' ')[0] || 'there'}. We reply to <span style={{ color: 'var(--blue-bright)' }}>{form.email}</span> within one working day.
        For anything urgent, <a href={SITE.whatsappHref()} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue-bright)' }}>WhatsApp us</a>.
      </p>
      <button type="button" className="btn-ghost" style={{ marginTop: 20 }} onClick={() => { reset(); setForm(f => ({ ...f, message: '' })) }}>Send another message</button>
    </div>
  )

  const err = (k: string) => fields[k] ? <p id={`${id}-${k}-err`} style={{ color: '#fca5a5', fontSize: 14, marginTop: 6 }}>{fields[k]}</p> : null
  const a11y = (k: string) => ({ id: `${id}-${k}`, 'aria-invalid': fields[k] ? true : undefined, 'aria-describedby': fields[k] ? `${id}-${k}-err` : undefined })

  return (
    <form onSubmit={onSubmit} noValidate style={{ display: 'grid', gap: 18 }} aria-describedby={error ? `${id}-form-err` : undefined}>
      <div className="form-grid two">
        <div>
          <label className="field-label" htmlFor={`${id}-name`}>Name *</label>
          <input {...a11y('name')} className="field" required autoComplete="name" value={form.name} onChange={set('name')} placeholder="Your full name" />
          {err('name')}
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-email`}>Email *</label>
          <input {...a11y('email')} className="field" required type="email" inputMode="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />
          {err('email')}
        </div>
      </div>
      <div className="form-grid two">
        <div>
          <label className="field-label" htmlFor={`${id}-phone`}>Phone / WhatsApp</label>
          <input {...a11y('phone')} className="field" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+256 7XX XXX XXX" />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-service`}>Service</label>
          <select {...a11y('service')} className="field" value={form.service} onChange={set('service')}>
            <option value="">Choose a service</option>
            {SERVICES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor={`${id}-budget`}>Budget</label>
        <select {...a11y('budget')} className="field" value={form.budget} onChange={set('budget')}>
          <option value="">Choose a range</option>
          {BUDGETS.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div>
        <label className="field-label" htmlFor={`${id}-message`}>Project details *</label>
        <textarea {...a11y('message')} className="field" required rows={5} style={{ resize: 'vertical', minHeight: 140 }} value={form.message} onChange={set('message')} placeholder="What are you building, who is it for, and when do you need it?" />
        {err('message')}
      </div>
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Leave this empty</label>
        <input id={`${id}-hp`} tabIndex={-1} autoComplete="off" value={form.company_website} onChange={set('company_website')} />
      </div>
      <div aria-live="polite">
        {status === 'error' && error && (
          <p id={`${id}-form-err`} style={{ color: '#fca5a5', fontSize: 14 }}>
            {error} <a href={`mailto:${SITE.email}`} style={{ color: 'var(--blue-bright)' }}>{SITE.email}</a>
          </p>
        )}
      </div>
      <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ minHeight: 52, width: '100%', fontSize: 15 }}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p style={{ fontSize: 14, color: 'var(--text-dimmer)', textAlign: 'center' }}>We reply within one working day. Your details are only used to answer you.</p>
    </form>
  )
}
