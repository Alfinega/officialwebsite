'use client'

import { useState } from 'react'
import { trackLead } from '@/components/ui/AnalyticsEvents'

export type SubmitStatus = 'idle' | 'sending' | 'success' | 'error'

/**
 * Shared submit logic for the site's forms: posts JSON, surfaces field-level
 * errors returned by the API, and fires the GA4 `generate_lead` event on success.
 */
export function useSubmit(endpoint: string, formName: string) {
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [error, setError] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})

  async function submit(data: Record<string, string>) {
    setStatus('sending'); setError(''); setFields({})
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const j = await r.json().catch(() => ({}))
      if (r.ok) { setStatus('success'); trackLead(formName); return true }
      setFields(j.fields || {})
      setError(j.error || 'Something went wrong. Please try again or WhatsApp us.')
      setStatus('error')
    } catch {
      setError('No connection. Check your internet and try again, or WhatsApp us.')
      setStatus('error')
    }
    return false
  }

  return { status, error, fields, submit, reset: () => { setStatus('idle'); setError(''); setFields({}) } }
}
