import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from '@/lib/site'

// CHG-2026-12-21-01 — the root layout says "index, follow"; Next.js also injects "noindex"
// on 404s, so the 404 page carried two contradicting robots tags. Override it here.
export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:40, textAlign:'center' }}>
      <span style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'9rem', lineHeight:1, color:'rgba(44,111,237,0.07)', display:'block' }}>404</span>
      <h1 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:28, color:'#fff', marginTop:-24, marginBottom:12 }}>Page not found</h1>
      <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:16, color:'#8A8AAA', marginBottom:28, maxWidth:380 }}>This page doesn&apos;t exist or has moved. One of these should get you where you were going.</p>
      <nav aria-label="Where to go next" style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:12, maxWidth:560 }}>
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/portfolio" className="btn-ghost">Our work</Link>
        <Link href="/pricing" className="btn-ghost">Pricing</Link>
        <a href={SITE.whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp us</a>
      </nav>
    </div>
  )
}
