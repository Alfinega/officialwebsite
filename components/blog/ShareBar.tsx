'use client'

import { useState } from 'react'

/** Share links for an article. WhatsApp first: it is how most readers in Uganda share. */
export default function ShareBar({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: 'X', href: `https://x.com/intent/post?text=${t}&url=${u}` },
  ]
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }
  return (
    <div className="share-bar" role="group" aria-label="Share this article">
      <span className="share-label">Share</span>
      {links.map(l => <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="share-btn">{l.label}</a>)}
      <button type="button" className="share-btn" onClick={copy} aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
  )
}
