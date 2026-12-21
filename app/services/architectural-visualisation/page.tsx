import type { Metadata } from 'next'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import PageHero from '@/components/sections/PageHero'
import ServiceFAQ from '@/components/seo/ServiceFAQ'
import { SERVICE_FAQ, serviceSchema } from '@/lib/services'

export const metadata: Metadata = pageMeta({
  path: '/services/architectural-visualisation',
  title: 'Architectural Visualisation',
  description: 'Photorealistic 3D renders and architectural visualisations for developers and architects in Uganda.',
})

const DELIVERABLES = [
  'Photorealistic exterior renders', 'Photorealistic interior renders', '3D floor plan visualisation',
  'Virtual walkthrough animations', 'Construction presentation decks', 'Real estate marketing visuals', 'Before-and-after renovation renders',
]

export default function Page() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <PageHero
        eyebrow="Service 07"
        title={<>Architectural<br /><span style={{ color: '#2C6FED' }}>Visualisation.</span></>}
        subtitle="See it before it is built. Photorealistic 3D renders and architectural visualisations for developers and architects in Uganda."
        variant="svc-archviz"
      />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px var(--gutter) 80px' }}>

        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700, fontSize: 22, color: '#E4E4F0', marginBottom: 24 }}>What we deliver</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: 10 }}>
            {DELIVERABLES.map((d) => (
              <div key={d} style={{ display: 'flex', gap: 10, padding: '14px 16px', border: '1px solid #1C1C34', borderRadius: 10, background: '#0A0A16' }}>
                <span style={{ color: '#2C6FED', flexShrink: 0 }}>✓</span>
                <span style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: 13, color: '#9A9ABB', lineHeight: 1.6 }}>{d}</span>
              </div>
            ))}
          </div>
        </section>

        <ServiceFAQ service={serviceSchema('architectural-visualisation', 'Photorealistic 3D renders and architectural visualisations for developers and architects in Uganda.')} faq={SERVICE_FAQ['architectural-visualisation']} />

        <div style={{ padding: '32px', border: '1px solid rgba(44,111,237,0.2)', borderRadius: 16, background: 'rgba(44,111,237,0.04)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <p style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700, fontSize: 18, color: '#E4E4F0', marginBottom: 6 }}>Ready to get started?</p>
            <p style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: 14, color: '#8A8AAA' }}>Tell us about your project and we will send you a fixed quote within one working day.</p>
          </div>
          <Link href="/contact" style={{ padding: '12px 28px', borderRadius: 100, background: 'linear-gradient(135deg,#2C6FED,#1A52C4)', color: '#fff', fontFamily: "var(--font-syne), sans-serif", fontWeight: 600, fontSize: 13, textDecoration: 'none', whiteSpace: 'nowrap' }}>Get a quote</Link>
        </div>
      </div>
    </div>
  )
}
