'use client'

/**
 * Navbar — CHG-2026-12-11-04
 *
 * Layout switches with CSS media queries (globals.css → .nav-*), not a JS width
 * check, so the server HTML is already correct on phones (no desktop-menu flash).
 * Desktop breakpoint is 1080px: six links + logo + CTA do not fit at 768–1079px.
 * Dropdowns open on hover, keyboard focus, or click/tap; Escape closes everything.
 * Escape also hides a menu that is open only because of focus or hover, and returns focus to
 * its button (CHG-2027-01-02-01); the menu works again on the next hover, focus or click.
 * The mobile sheet is `inert` while closed so its links are not tab-reachable.
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '@/lib/site'

type Item = { label: string; href: string; children?: { label: string; href: string }[] }

const NAV: Item[] = [
  { label: 'Services', href: '/services', children: [
    { label: 'All services',                     href: '/services' },
    { label: 'Web Design & Development',         href: '/services/web-design' },
    { label: 'Web, Mobile & Desktop App Design', href: '/services/app-design' },
    { label: 'SEO & Digital Marketing',          href: '/services/seo-marketing' },
    { label: 'Branding & Graphic Design',        href: '/services/branding-design' },
    { label: 'Video, Animation & Image Editing', href: '/services/media-production' },
    { label: 'Event Coverage & Live Streaming',  href: '/services/event-coverage-streaming' },
    { label: 'Architectural Visualisation',      href: '/services/architectural-visualisation' },
    { label: 'Cybersecurity & Data Services',    href: '/services/cybersecurity-data' },
  ]},
  { label: 'Work', href: '/portfolio' },
  { label: 'About', href: '/about', children: [
    { label: 'About Alffy', href: '/about' },
    { label: 'Our Story',   href: '/about/story' },
    { label: 'The Team',    href: '/about/team' },
    { label: 'Why Alffy',   href: '/about/why' },
  ]},
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog',    href: '/blog' },
  { label: 'Careers', href: '/careers' },
]

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" style={{ opacity: 0.5 }}>
    <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const isActive = (path: string, href: string) => href === '/' ? path === '/' : path === href || path.startsWith(href + '/')

export default function Navbar() {
  const path = usePathname() || '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState<string | null>(null)
  const [dismissed, setDismissed] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // Close menus on navigation
  useEffect(() => { setOpen(false); setDrop(null) }, [path])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const sheet = sheetRef.current
    if (sheet) {
      if (open) sheet.removeAttribute('inert')
      else sheet.setAttribute('inert', '')
    }
    return () => { document.documentElement.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false); setDrop(null); setDismissed(true)
      // The focused link is about to be hidden: hand focus back to the button that owns the menu
      const menu = document.activeElement?.closest('.nav-drop')
      menu?.parentElement?.querySelector('button')?.focus()
    }
    const onClick = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('.nav-item')) setDrop(null) }
    window.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick) }
  }, [])

  return (
    <>
      <header className="nav" data-scrolled={scrolled} data-open={open}>
        <div className="nav-inner">
          <Link href="/" aria-label="Alffy home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/alffy-icon.svg" alt="" width={34} height={34} style={{ display: 'block', borderRadius: 8 }} />
            <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--text)', letterSpacing: '-0.02em', lineHeight: 1 }}>
              Alffy<span style={{ fontWeight: 400, fontSize: 13, color: 'var(--text-dimmer)', marginLeft: 5 }}>(Alfinega)</span>
            </span>
          </Link>

          <nav aria-label="Main">
            <ul className="nav-links" style={{ listStyle: 'none' }}>
              {NAV.map(item => {
                const active = isActive(path, item.href)
                if (!item.children) {
                  return (
                    <li key={item.label} className="nav-item">
                      <Link href={item.href} className="nav-link" aria-current={active ? 'page' : undefined}>{item.label}</Link>
                    </li>
                  )
                }
                const isOpen = drop === item.label
                return (
                  <li key={item.label} className="nav-item" data-open={isOpen} data-dismissed={dismissed}
                    onMouseEnter={() => setDismissed(false)}
                    onFocus={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDismissed(false) }}>
                    <button
                      type="button"
                      className="nav-link"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => { setDismissed(false); setDrop(isOpen ? null : item.label) }}
                    >
                      {item.label} <Chevron />
                    </button>
                    <div className="nav-drop">
                      {item.children.map(c => (
                        <Link key={c.href} href={c.href} aria-current={path === c.href ? 'page' : undefined}>{c.label}</Link>
                      ))}
                    </div>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <Link href="/contact" className="btn-primary nav-cta" style={{ minHeight: 40, fontSize: 13, padding: '0 20px' }}>Start a project</Link>
            <button
              type="button"
              className="nav-burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(o => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-nav" ref={sheetRef} className="nav-sheet" data-open={open} aria-label="Site menu">
        <nav aria-label="Mobile">
          {NAV.map(item => item.children ? (
            <details key={item.label} open={isActive(path, item.href)}>
              <summary>{item.label}<Chevron /></summary>
              <div className="sheet-sub">
                {item.children.map(c => (
                  <Link key={c.href} href={c.href} aria-current={path === c.href ? 'page' : undefined}>{c.label}</Link>
                ))}
              </div>
            </details>
          ) : (
            <Link key={item.label} href={item.href} className="sheet-top" aria-current={isActive(path, item.href) ? 'page' : undefined}>{item.label}</Link>
          ))}
        </nav>
        <div style={{ marginTop: 28, display: 'grid', gap: 10 }}>
          <Link href="/contact" className="btn-primary" style={{ minHeight: 52 }}>Start a project</Link>
          <a href={SITE.whatsappHref('Hello Alffy, I would like to discuss a project')} className="btn-ghost" style={{ minHeight: 52 }} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          <a href={`mailto:${SITE.email}`} style={{ marginTop: 12, color: 'var(--blue-bright)', fontSize: 15, textDecoration: 'none' }}>{SITE.email}</a>
          <a href={`tel:${SITE.phoneE164}`} style={{ color: 'var(--text-faint)', fontSize: 15, textDecoration: 'none' }}>{SITE.phoneDisplay}</a>
        </div>
      </div>
    </>
  )
}
