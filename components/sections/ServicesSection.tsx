import Link from 'next/link'

const SERVICES = [
  { n:'01', title:'Web Design & Development',        slug:'web-design',                tagline:'Websites that convert visitors into customers' },
  { n:'02', title:'Web, Mobile & Desktop App Design', slug:'app-design',              tagline:'Software people understand on first use' },
  { n:'03', title:'SEO & Digital Marketing',         slug:'seo-marketing',             tagline:'Rank higher. Reach further. Grow faster.' },
  { n:'04', title:'Branding & Graphic Design',       slug:'branding-design',           tagline:'Visual identity that sticks' },
  { n:'05', title:'Video, Animation & Image Editing',slug:'media-production',          tagline:'Moving stories. Static perfection.' },
  { n:'06', title:'Event Coverage & Live Streaming', slug:'event-coverage-streaming',  tagline:'Captured on the day. Seen everywhere.' },
  { n:'07', title:'Architectural Visualisation',     slug:'architectural-visualisation',tagline:"See it before it's built" },
  { n:'08', title:'Cybersecurity & Data Services',   slug:'cybersecurity-data',        tagline:'Protect your data. Manage your scale.' },
]

function Row({ s }: { s: typeof SERVICES[0] }) {
  return (
    <Link href={`/services/${s.slug}`} className="service-row">
      <span style={{ display:'flex', alignItems:'center', gap:20 }}>
        <span style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', width:24, flexShrink:0 }}>{s.n}</span>
        <span className="service-row-title">{s.title}</span>
      </span>
      <span style={{ display:'flex', alignItems:'center', gap:20 }}>
        <span className="service-row-tagline">{s.tagline}</span>
        <span className="service-row-arrow">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </span>
    </Link>
  )
}

export default function ServicesSection() {
  return (
    <section style={{ maxWidth:1440, margin:'0 auto', padding:'100px var(--gutter)' }}>
      <div style={{ display:'flex', flexWrap:'wrap', alignItems:'flex-end', justifyContent:'space-between', gap:24, marginBottom:56 }}>
        <div>
          <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:12 }}>What we do</p>
          <h2 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'clamp(2.2rem,5vw,4.5rem)', lineHeight:0.95, letterSpacing:'-0.025em', color:'#E4E4F0' }}>
            8 services.<br /><span style={{ color:'#2C6FED' }}>One team.</span>
          </h2>
        </div>
        <div style={{ maxWidth:340 }}>
          <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:16, color:'#8A8AAA', lineHeight:1.7, marginBottom:16 }}>
            Comprehensive digital solutions from one expert agency. No outsourcing, no middlemen — just craft.
          </p>
          <Link href="/services" style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:15, color:'var(--blue-bright)', textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 }}>
            View all services
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </div>
      <div>{SERVICES.map(s => <Row key={s.slug} s={s} />)}</div>
    </section>
  )
}
