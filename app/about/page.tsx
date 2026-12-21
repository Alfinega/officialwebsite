import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import { HoverCard } from '@/components/ui/HoverCard'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = pageMeta({
  path: '/about',
  title: 'About Us',
  description: 'Alffy (Alfinega) is a digital agency founded in Kampala, Uganda in 2025 delivering web design, SEO, branding, and media production across East Africa.',
})

const STATS = [
  { v:'2025', l:'Year Founded' }, { v:'8+', l:'Projects Delivered' },
  { v:'6', l:'Services Offered' }, { v:'UG', l:'Proudly Ugandan' },
]
const VALUES = [
  { title:'Craft over shortcuts',    body:'Every deliverable is built specifically for the client. No cheap templates, no cookie-cutter solutions.' },
  { title:'Honest communication',    body:'Fixed quotes, clear timelines, direct updates. If something changes, you hear from us before it affects your project.' },
  { title:'Local roots, global bar', body:'We understand the Ugandan market. The quality of our work is judged against the best agencies anywhere in the world.' },
  { title:'Measurable outcomes',     body:'We care about results — more traffic, more conversions, stronger brand recognition — not just aesthetics.' },
]

export default function AboutPage() {
  return (
    <div style={{ minHeight:'100vh' }}>
      <JsonLd data={[webPageLd('AboutPage', '/about', 'About Alffy (Alfinega)', 'Who we are: a digital agency in Makindye, Kampala, founded in January 2025.'), breadcrumbLd([['About', '/about']])]} />
      <PageHero
        eyebrow="About Alffy"
        title={<>A digital agency<br /><span style={{ color:'#2C6FED' }}>built in Kampala.</span></>}
        subtitle="We started Alffy because we saw Ugandan businesses being underserved. We decided to do it differently."
        variant="about-hub"
      />

      <section style={{ borderTop:'1px solid #1C1C34', borderBottom:'1px solid #1C1C34', background:'#0A0A16' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'32px var(--gutter)', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(140px,100%),1fr))', gap:24 }}>
          {STATS.map(s => (
            <div key={s.l} style={{ textAlign:'center' }}>
              <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:36, color:'#2C6FED', lineHeight:1 }}>{s.v}</p>
              <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:10, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginTop:6 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth:1200, margin:'0 auto', padding:'72px var(--gutter)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap:64, alignItems:'center' }}>
          <div>
            <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:11, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:14 }}>Who We Are</p>
            <h2 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'clamp(1.8rem,3.5vw,3rem)', lineHeight:1, letterSpacing:'-0.025em', color:'#E4E4F0', marginBottom:20 }}>Small team.<br />Big output.</h2>
            <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#8A8AAA', lineHeight:1.8, marginBottom:16 }}>
              Alffy was founded in January 2025 by Mr. Mullo Nashiifu under the parent company Alfinega. He leads the agency as CEO & Founder. We launched publicly in January 2026 with a clear mission: give Ugandan businesses access to agency-grade digital work at fair local prices.
            </p>
            <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#8A8AAA', lineHeight:1.8, marginBottom:28 }}>
              We are based in Makindye, Kampala. Everything — web design, SEO, branding, video, animation, cybersecurity — is handled in-house. No outsourcing, no corners cut.
            </p>
            <Link href="/about/story" style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:13, color:'var(--blue-bright)', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
              Read our full story
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            {VALUES.map(v => (
              <div key={v.title} style={{ padding:'20px 22px', border:'1px solid #1C1C34', borderRadius:14, background:'#0A0A16' }}>
                <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:14, color:'#E4E4F0', marginBottom:6 }}>{v.title}</p>
                <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:13, color:'#8A8AAA', lineHeight:1.7 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth:1200, margin:'0 auto', padding:'0 var(--gutter) 80px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap:14 }}>
          <HoverCard href="/about/story" title="Our Story"  desc="How Alffy started and where we are going." />
          <HoverCard href="/about/team"  title="The Team"   desc="Meet the leadership behind the work." />
          <HoverCard href="/about/why"   title="Why Alffy"  desc="What makes us different from every other agency." />
        </div>
      </section>
    </div>
  )
}
