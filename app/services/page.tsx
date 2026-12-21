import type { Metadata } from 'next'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import { HoverServiceRow } from '@/components/ui/HoverCard'
import PageHero from '@/components/sections/PageHero'
import JsonLd from '@/components/seo/JsonLd'
import { SERVICES } from '@/lib/services'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { SITE } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  path: '/services',
  title: 'Services',
  description: 'Web design, app design, SEO, branding, video, event coverage and live streaming, architectural visualisation, and cybersecurity services in Kampala, Uganda.',
})


export default function ServicesPage() {
  return (
    <div style={{ minHeight:'100vh' }}>
      <JsonLd data={[
        { ...webPageLd('CollectionPage', '/services', 'Services', 'Eight digital services delivered in-house from Kampala, Uganda.'),
          mainEntity: { '@type': 'ItemList', itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE.url}/services/${s.slug}` })) } },
        breadcrumbLd([['Services', '/services']]),
      ]} />
      <PageHero
        eyebrow="What We Do"
        title={<>8 services.<br /><span style={{ color:'#2C6FED' }}>All in-house.</span></>}
        subtitle="Every service is delivered entirely in-house by our team in Kampala. No outsourcing, no subcontractors. You get direct access to the people doing the actual work."
        variant="services-hub"
      />
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'56px var(--gutter) 80px' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {SERVICES.map(s => (
            <HoverServiceRow key={s.slug} href={`/services/${s.slug}`} n={s.n} title={s.title} desc={s.desc} price={s.price} icon={s.icon} />
          ))}
        </div>
        <div style={{ marginTop:48, padding:'32px', border:'1px solid #1C1C34', borderRadius:16, background:'rgba(44,111,237,0.04)', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:24 }}>
          <div>
            <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:18, color:'#E4E4F0', marginBottom:8 }}>Not sure which service you need?</p>
            <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#8A8AAA' }}>Tell us your goal. We will recommend the right combination.</p>
          </div>
          <Link href="/contact" style={{ padding:'12px 28px', borderRadius:100, background:'linear-gradient(135deg,#2C6FED,#1A52C4)', color:'#fff', fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:13, textDecoration:'none', whiteSpace:'nowrap' }}>Talk to us</Link>
        </div>
      </div>
    </div>
  )
}
