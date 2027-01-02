'use client'

/**
 * CookieBanner — GA4 Consent Mode. Analytics stays denied until the visitor accepts.
 * While open it sets body[data-cookie-open] and --cookie-h so the WhatsApp button
 * moves above it instead of covering the buttons (CHG-2026-12-11-05).
 *
 * It waits until the visitor has scrolled a third of a screen and is one slim line, because
 * the old box covered "Start a project" and "See our work" on many phones (CHG-2027-01-02-01).
 * Nothing is lost by waiting: without a choice, analytics stays denied.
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
        const onScroll = () => {
          if (window.scrollY < window.innerHeight / 3) return
          setShow(true)
          window.removeEventListener('scroll', onScroll)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
      }
    } catch { /* storage blocked: stay hidden, analytics stays denied */ }
  }, [])

  useEffect(() => {
    const b = document.body
    if (!show) { delete b.dataset.cookieOpen; return }
    const set = () => b.style.setProperty('--cookie-h', `${ref.current?.offsetHeight ?? 61}px`)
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
      <p className="cookie-text">
        <span className="cookie-long">We use analytics cookies to understand which pages help visitors. No ads, no selling data. </span>
        <span className="cookie-short">Analytics cookies? No ads. </span>
        <Link href="/privacy-policy">Privacy policy</Link>
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn-primary" onClick={() => choose(true)}>Accept</button>
        <button type="button" className="btn-ghost" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  )
}
