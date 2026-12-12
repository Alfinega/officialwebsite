import type { Metadata } from 'next'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = pageMeta({
  path: '/portfolio/branding',
  title: 'Branding Portfolio',
  description: 'Brand identity and graphic design work by Alffy (Alfinega) in Kampala, Uganda.',
  noindex: true,
})

export default function Page() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <PageHero
        eyebrow="Portfolio"
        title="Branding Portfolio"
        subtitle="Brand identities and visual systems we have created for businesses across Uganda."
        variant="portfolio-branding"
        height="42vh"
      />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px var(--gutter) 80px' }}>
        <Link href="/portfolio" style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: '#7E7EA2', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>← All work</Link>
        <p style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: 16, color: '#8A8AAA', maxWidth: 500, lineHeight: 1.75, marginBottom: 32 }}>These projects are part of our full portfolio. View the complete portfolio to see all live work.</p>
        <Link href="/portfolio" style={{ padding: '12px 28px', borderRadius: 100, background: 'linear-gradient(135deg,#2C6FED,#1A52C4)', color: '#fff', fontFamily: "var(--font-syne), sans-serif", fontWeight: 600, fontSize: 13, textDecoration: 'none' }}>View all projects</Link>
      </div>
    </div>
  )
}
