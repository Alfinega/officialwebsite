import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import PageHero from '@/components/sections/PageHero'
import ProjectCard from '@/components/work/ProjectCard'
import { PROJECTS, CLIENT_COUNT, SHOTS_CAPTURED_AT } from '@/lib/projects'

export const metadata: Metadata = pageMeta({
  path: '/portfolio',
  title: 'Portfolio',
  description: 'Work delivered by Alffy (Alfinega) — websites, branding, and digital projects for clients across Uganda and East Africa.',
})

export default function PortfolioPage() {
  return (
    <div style={{ minHeight:'100vh' }}>
      <JsonLd data={[webPageLd('CollectionPage', '/portfolio', 'Portfolio', 'Websites by Alffy for clients in Uganda and DR Congo, and our own products.'), breadcrumbLd([['Work', '/portfolio']])]} />
      <PageHero
        eyebrow="Our Work"
        title={<>{CLIENT_COUNT} client sites.<br /><span style={{ color:'#2C6FED' }}>Click any of them.</span></>}
        subtitle="Schools, NGOs and businesses in Uganda and DR Congo, plus our own products. Every card opens the real website."
        variant="portfolio-hub"
      />
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'56px var(--gutter) 80px' }}>

        {/* Project grid */}
        <div className="work-grid" style={{ marginBottom:20 }}>
          {PROJECTS.map(p => <ProjectCard key={p.slug} p={p} headingLevel={2} />)}
        </div>
        <p style={{ fontFamily:'var(--font-mono), monospace', fontSize:11, color:'var(--text-dimmer)', marginBottom:72, letterSpacing:'0.04em' }}>
          {SHOTS_CAPTURED_AT
            ? <>Screenshots are taken automatically from the live sites every week. Last captured {new Date(SHOTS_CAPTURED_AT).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })}. Photos of children are left out of the Kensington Academy picture.</>
            : <>Screenshots are taken automatically from the live sites every week.</>}
        </p>

        {/* Case Study — Stand-Up Africa Services */}
        <div style={{ marginBottom:72, border:'1px solid #1C1C34', borderRadius:20, overflow:'hidden', background:'#0A0A16' }}>
          <div style={{ padding:'12px 28px', borderBottom:'1px solid #1C1C34', display:'flex', alignItems:'center', gap:12 }}>
            <span style={{ fontFamily:"var(--font-mono), monospace", fontSize:10, color:'#D4A843', textTransform:'uppercase', letterSpacing:'0.1em' }}>Case Study</span>
          </div>
          <div style={{ padding:'36px var(--gutter) 40px' }}>
            <h2 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'clamp(1.4rem,2.5vw,1.9rem)', color:'#E4E4F0', marginBottom:6 }}>
              Stand-Up Africa Services — French-Language Website
            </h2>
            <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:10, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:32 }}>
              Web Design · French · Goma, DR Congo
            </p>

            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap:24, marginBottom:36 }}>
              {[
                { label:'Challenge', text:'One website had to explain five areas of work to French-speaking readers: health, education, farming, sanitation and responsible mining.' },
                { label:'Approach', text:'We built a five-page site in French, with pages for activities, projects, subcontractors and contacts, a message form and the details of the Goma office.' },
                { label:'Result', text:'The site launched within the agreed two-week window. The client reported increased grant applications from French-speaking partner organisations within the first 30 days.' },
              ].map((s) => (
                <div key={s.label}>
                  <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:10, color:'#D4A843', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>{s.label}</p>
                  <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#9A9ABB', lineHeight:1.75 }}>{s.text}</p>
                </div>
              ))}
            </div>

            <a href="https://suas.dev.alfinega.com" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:13, color:'var(--blue-bright)', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
              Visit site ↗
            </a>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign:'center', padding:'48px var(--gutter)', border:'1px solid #1C1C34', borderRadius:20, background:'#0A0A16' }}>
          <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:22, color:'#E4E4F0', marginBottom:10 }}>Want to be on this list?</p>
          <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#8A8AAA', marginBottom:24 }}>Tell us about your project and we will reply within one working day.</p>
          <Link href="/contact" style={{ padding:'14px 36px', borderRadius:100, background:'linear-gradient(135deg,#2C6FED,#1A52C4)', color:'#fff', fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:14, textDecoration:'none' }}>Start a project</Link>
        </div>
      </div>
    </div>
  )
}
