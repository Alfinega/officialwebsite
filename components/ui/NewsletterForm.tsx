'use client'

import { useId, useState } from 'react'
import { useSubmit } from '@/lib/use-submit'

export default function NewsletterForm() {
  const id = useId()
  const [email, setEmail] = useState('')
  const [hp, setHp] = useState('')
  const { status, error, submit } = useSubmit('/api/newsletter', 'newsletter')

  if (status === 'success') return <p role="status" style={{ fontSize: 14, color: 'var(--blue-bright)' }}>✓ You&apos;re on the list.</p>

  return (
    <form onSubmit={e => { e.preventDefault(); void submit({ email, company_website: hp }) }} noValidate>
      <label htmlFor={`${id}-email`} className="field-label">Newsletter — monthly, no spam</label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          id={`${id}-email`} type="email" inputMode="email" autoComplete="email" required value={email}
          onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="field"
          style={{ borderRadius: 100, minHeight: 44 }} aria-invalid={status === 'error' || undefined}
        />
        <button type="submit" disabled={status === 'sending'} aria-label="Subscribe to the newsletter" className="btn-primary" style={{ width: 44, minHeight: 44, padding: 0, flexShrink: 0 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <div className="hp-field" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={hp} onChange={e => setHp(e.target.value)} /></div>
      <p aria-live="polite" style={{ fontSize: 13, color: '#fca5a5', marginTop: 6, minHeight: 0 }}>{status === 'error' ? error : ''}</p>
    </form>
  )
}
