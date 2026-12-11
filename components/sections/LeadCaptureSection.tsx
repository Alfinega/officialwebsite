'use client'

/**
 * LeadCaptureSection — free website audit offer on the homepage.
 * CHG-2026-12-11-07: posts to /api/audit with the website address (previously it
 * went to /api/newsletter with only an email, so there was nothing to audit).
 */
import { useId, useState } from 'react'
import { useSubmit } from '@/lib/use-submit'

export default function LeadCaptureSection() {
  const id = useId()
  const [f, setF] = useState({ website: '', email: '', whatsapp: '', company_website: '' })
  const { status, error, fields, submit } = useSubmit('/api/audit', 'audit')
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF(p => ({ ...p, [k]: e.target.value }))

  return (
    <section className="container" style={{ paddingBottom: 'clamp(56px, 8vw, 96px)' }} aria-labelledby={`${id}-h`}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))', gap: 'clamp(24px, 4vw, 56px)', alignItems: 'center',
        padding: 'clamp(24px, 5vw, 56px)', border: '1px solid var(--border)', borderRadius: 24,
        background: 'radial-gradient(120% 140% at 0% 0%, rgba(44,111,237,0.10) 0%, transparent 55%), var(--surface)',
      }}>
        <div>
          <p className="tag tag-blue" style={{ marginBottom: 16 }}>Free · No commitment</p>
          <h2 id={`${id}-h`} style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--text)', marginBottom: 14 }}>
            Get a free website audit.
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text-faint)', lineHeight: 1.7, maxWidth: 460 }}>
            Send us your site. We check speed on a mobile connection, Google visibility, mobile layout and design, and reply with a short list of fixes, ranked by impact. No pitch, no invoice.
          </p>
          <ul style={{ listStyle: 'none', marginTop: 20, display: 'grid', gap: 8 }}>
            {['Mobile speed and Core Web Vitals', 'Google search and Maps visibility', 'Design, trust and enquiry flow'].map(t => (
              <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 15, color: 'var(--text-muted)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="var(--blue-bright)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>{t}
              </li>
            ))}
          </ul>
        </div>

        <div>
          {status === 'success' ? (
            <div role="status" style={{ padding: 28, border: '1px solid rgba(44,111,237,0.3)', borderRadius: 16, background: 'rgba(44,111,237,0.06)' }}>
              <p style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 19, color: 'var(--text)', marginBottom: 6 }}>Request received.</p>
              <p style={{ fontSize: 15, color: 'var(--text-faint)', lineHeight: 1.6 }}>We will send your audit to {f.email} within two working days.</p>
            </div>
          ) : (
            <form noValidate onSubmit={e => { e.preventDefault(); void submit(f) }} style={{ display: 'grid', gap: 14 }}>
              <div>
                <label className="field-label" htmlFor={`${id}-web`}>Your website *</label>
                <input id={`${id}-web`} className="field" inputMode="url" autoComplete="url" placeholder="yourbusiness.co.ug" value={f.website} onChange={set('website')} aria-invalid={fields.website ? true : undefined} />
                {fields.website && <p style={{ color: '#fca5a5', fontSize: 13, marginTop: 6 }}>{fields.website}</p>}
              </div>
              <div className="form-grid two">
                <div>
                  <label className="field-label" htmlFor={`${id}-email`}>Email *</label>
                  <input id={`${id}-email`} className="field" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value={f.email} onChange={set('email')} aria-invalid={fields.email ? true : undefined} />
                  {fields.email && <p style={{ color: '#fca5a5', fontSize: 13, marginTop: 6 }}>{fields.email}</p>}
                </div>
                <div>
                  <label className="field-label" htmlFor={`${id}-wa`}>WhatsApp</label>
                  <input id={`${id}-wa`} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+256 7XX XXX XXX" value={f.whatsapp} onChange={set('whatsapp')} />
                </div>
              </div>
              <div className="hp-field" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={f.company_website} onChange={set('company_website')} /></div>
              <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ minHeight: 52, fontSize: 15 }}>
                {status === 'sending' ? 'Sending…' : 'Get my free audit'}
              </button>
              <p aria-live="polite" style={{ fontSize: 13, textAlign: 'center', color: status === 'error' ? '#fca5a5' : 'var(--text-dimmer)' }}>
                {status === 'error' ? error : 'No spam. One email with your results.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
