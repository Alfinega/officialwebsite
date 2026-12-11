'use client'

/**
 * CookieBanner — GA4 Consent Mode. Analytics stays denied until the visitor accepts.
 * While open it sets body[data-cookie-open] and --cookie-h so the WhatsApp button
 * moves above it instead of covering the buttons (CHG-2026-12-11-05).
 */
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

const KEY = 'alffy-cookies'

function consent(granted: boolean) {
  try { if (typeof gtag === 'function') gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' }) } catch {}
}

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY)
      if (v === 'accepted') consent(true)
      else if (!v) {
        // Wait a moment so the banner never competes with the hero on first paint
        const t = setTimeout(() => setShow(true), 1200)
        return () => clearTimeout(t)
      }
    } catch { /* storage blocked: stay hidden, analytics stays denied */ }
  }, [])

  useEffect(() => {
    const b = document.body
    if (!show) { delete b.dataset.cookieOpen; return }
    const set = () => b.style.setProperty('--cookie-h', `${ref.current?.offsetHeight ?? 150}px`)
    set(); b.dataset.cookieOpen = 'true'
    window.addEventListener('resize', set)
    return () => { window.removeEventListener('resize', set); delete b.dataset.cookieOpen }
  }, [show])

  const choose = (accepted: boolean) => {
    try { localStorage.setItem(KEY, accepted ? 'accepted' : 'declined') } catch {}
    consent(accepted)
    setShow(false)
  }

  if (!show) return null

  return (
    <div ref={ref} className="cookie-banner" role="region" aria-label="Cookie preferences">
      <p style={{ fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.6, marginBottom: 14 }}>
        We use analytics cookies to understand which pages help visitors. No ads, no selling data.{' '}
        <Link href="/privacy-policy" style={{ color: 'var(--blue-bright)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Privacy policy</Link>
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" className="btn-primary" style={{ flex: 1, minHeight: 42, boxShadow: 'none' }} onClick={() => choose(true)}>Accept</button>
        <button type="button" className="btn-ghost" style={{ flex: 1, minHeight: 42 }} onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  )
}
