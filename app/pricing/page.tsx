import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd, faqLd } from '@/lib/schema'
import { PRICING_FAQ } from '@/lib/pricing-faq'
import { pageMeta, SITE } from '@/lib/site'
import { WEB_PACKAGES, SEO_PACKAGES, BRAND_PACKAGES, packageHref } from '@/lib/packages'
import Link from 'next/link'
import PricingFAQ from '@/components/ui/PricingFAQ'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = pageMeta({
  path: '/pricing',
  title: 'Pricing',
  description: 'Transparent UGX pricing for web design, SEO, and branding services. No hidden fees.',
})

const S: React.CSSProperties = { fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'clamp(1.6rem,3vw,2.2rem)', lineHeight:0.95, letterSpacing:'-0.02em', color:'#E4E4F0', marginBottom:32 }

export default function PricingPage() {
  return (
    <div style={{ minHeight:'100vh' }}>
      <JsonLd data={[webPageLd('WebPage', '/pricing', 'Pricing', 'Published UGX prices for websites, SEO and branding.'), breadcrumbLd([['Pricing', '/pricing']]), faqLd(PRICING_FAQ)]} />
      <PageHero
        eyebrow="Transparent Pricing"
        title={<>No hidden fees.<br /><span style={{ color:'#2C6FED' }}>Ever.</span></>}
        subtitle="Every price is in Uganda Shillings (UGX). Fixed quotes, no hourly billing, no surprise invoices."
        variant="pricing"
      />
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'56px var(--gutter) 80px' }}>

        {/* Web */}
        <h2 style={S}>Website Design & Development</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(280px,100%),1fr))', gap:16, marginBottom:72 }}>
          {WEB_PACKAGES.map(p => (
            <div key={p.tier} style={{ padding:'28px 28px 32px', border:`1px solid ${p.featured ? '#2C6FED' : '#1C1C34'}`, borderRadius:16, background: p.featured ? 'rgba(44,111,237,0.05)' : '#0A0A16', position:'relative', display:'flex', flexDirection:'column' }}>
              {p.featured && <span style={{ position:'absolute', top:'-12px', left:'50%', transform:'translateX(-50%)', background:'#2C6FED', color:'#fff', fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:13, padding:'4px 14px', borderRadius:100 }}>RECOMMENDED</span>}
              <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{p.tier}</p>
              <div style={{ marginBottom:4 }}>
                <span style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:p.price==='Custom'?32:(p.price.includes('–')?20:28), color: p.featured ? '#2C6FED' : '#E4E4F0' }}>{p.price==='Custom' ? 'Custom' : `UGX ${p.price}`}</span>
              </div>
              <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#7E7EA2', marginBottom:20 }}>One-time</p>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8, marginBottom:24 }}>
                {p.features.map(f => <li key={f} style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#9A9ABB', display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ color:'var(--blue-bright)', fontSize:15 }}>✓</span>{f}
                </li>)}
              </ul>
              <Link href={packageHref(p)} className={p.featured ? 'btn-primary' : 'btn-ghost'} style={{ width:'100%', marginTop:'auto' }}>{p.cta}</Link>
            </div>
          ))}
        </div>

        {/* SEO */}
        <h2 style={S}>SEO & Digital Marketing <span style={{ fontFamily:"var(--font-outfit), sans-serif", fontWeight:400, fontSize:15, color:'#7E7EA2' }}>monthly retainer</span></h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(260px,100%),1fr))', gap:14, marginBottom:72 }}>
          {SEO_PACKAGES.map(p => (
            <div key={p.tier} style={{ padding:'24px 24px 28px', border:'1px solid #1C1C34', borderRadius:14, background:'#0A0A16', display:'flex', flexDirection:'column' }}>
              <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{p.tier}</p>
              <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:26, color:'#E4E4F0', marginBottom:4 }}>UGX {p.price}</p>
              <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#7E7EA2', marginBottom:18 }}>per month · 3-month minimum</p>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:7, marginBottom:24 }}>
                {p.features.map(f => <li key={f} style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#9A9ABB', display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ color:'#2C6FED' }}>✓</span>{f}
                </li>)}
              </ul>
              <Link href={packageHref(p)} className="btn-ghost" style={{ width:'100%', marginTop:'auto' }}>{p.cta}</Link>
            </div>
          ))}
        </div>

        {/* Branding */}
        <h2 style={S}>Branding & Graphic Design</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(260px,100%),1fr))', gap:14, marginBottom:72 }}>
          {BRAND_PACKAGES.map(p => (
            <div key={p.tier} style={{ padding:'24px 24px 28px', border:'1px solid #1C1C34', borderRadius:14, background:'#0A0A16', display:'flex', flexDirection:'column' }}>
              <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{p.tier}</p>
              <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:26, color:'#E4E4F0', marginBottom:4 }}>UGX {p.price}</p>
              <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#7E7EA2', marginBottom:18 }}>one-time</p>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:7, marginBottom:24 }}>
                {p.features.map(f => <li key={f} style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#9A9ABB', display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ color:'#D4A843' }}>✓</span>{f}
                </li>)}
              </ul>
              <Link href={packageHref(p)} className="btn-ghost" style={{ width:'100%', marginTop:'auto' }}>{p.cta}</Link>
            </div>
          ))}
        </div>

        <PricingFAQ />

        {/* The page used to stop after the questions — CHG-2027-01-02-01 */}
        <section aria-labelledby="pricing-next-h" style={{ marginTop:72, padding:'clamp(28px,5vw,48px)', border:'1px solid #1C1C34', borderRadius:20, background:'#0A0A16', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:28 }}>
          <div style={{ maxWidth:520 }}>
            <h2 id="pricing-next-h" style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:'clamp(1.4rem,2.6vw,1.9rem)', lineHeight:1.15, color:'#E4E4F0', marginBottom:10 }}>Not sure which one fits?</h2>
            <p style={{ fontSize:16, color:'#9A9ABB', lineHeight:1.65 }}>Tell us what you need and we reply with a fixed quote within one working day.</p>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
            <Link href="/contact" className="btn-primary" style={{ minHeight:52 }}>Ask for a quote</Link>
            <a href={SITE.whatsappHref("Hello Alffy, I'd like to ask about your pricing.")} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ minHeight:52 }}>Ask on WhatsApp</a>
          </div>
        </section>
      </div>
    </div>
  )
}
