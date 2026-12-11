'use client'

/**
 * AnalyticsEvents — sends GA4 conversion events without touching each link.
 * Listens for clicks on WhatsApp, phone and email links anywhere on the page,
 * and for the `alffy:lead` custom event that the forms dispatch on success.
 * Events respect Consent Mode: with analytics denied, GA4 sends cookieless pings only.
 */
import { useEffect } from 'react'

export function trackLead(form: string, extra: Record<string, string> = {}) {
  try { window.dispatchEvent(new CustomEvent('alffy:lead', { detail: { form, ...extra } })) } catch {}
}

function send(name: string, params: Record<string, unknown>) {
  try { if (typeof gtag === 'function') gtag('event', name, params) } catch {}
}

export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      const page = window.location.pathname
      if (href.includes('wa.me/')) send('whatsapp_click', { page, link_text: a.textContent?.trim().slice(0, 60) })
      else if (href.startsWith('tel:')) send('phone_click', { page })
      else if (href.startsWith('mailto:')) send('email_click', { page })
    }
    const onLead = (e: Event) => {
      const d = (e as CustomEvent).detail || {}
      send('generate_lead', { page: window.location.pathname, ...d })
    }
    document.addEventListener('click', onClick)
    window.addEventListener('alffy:lead', onLead)
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('alffy:lead', onLead) }
  }, [])
  return null
}
