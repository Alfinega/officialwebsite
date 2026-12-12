import Link from 'next/link'
import { SOCIALS } from '@/lib/socials'
import { SITE } from '@/lib/site'
import NewsletterForm from '@/components/ui/NewsletterForm'

const SERVICES = [
  { label:'Web Design & Development',       href:'/services/web-design' },
  { label:'App Design (Web, Mobile, Desktop)', href:'/services/app-design' },
  { label:'SEO & Digital Marketing',         href:'/services/seo-marketing' },
  { label:'Branding & Graphic Design',       href:'/services/branding-design' },
  { label:'Video, Animation & Image Editing',href:'/services/media-production' },
  { label:'Event Coverage & Live Streaming', href:'/services/event-coverage-streaming' },
  { label:'Architectural Visualisation',     href:'/services/architectural-visualisation' },
  { label:'Cybersecurity & Data Services',   href:'/services/cybersecurity-data' },
]
const COMPANY = [
  { label:'About Us',  href:'/about' },
  { label:'Portfolio', href:'/portfolio' },
  { label:'Pricing',   href:'/pricing' },
  { label:'Blog',      href:'/blog' },
  { label:'Careers',   href:'/careers' },
  { label:'Contact',   href:'/contact' },
]
const LEGAL = [
  { label:'Privacy Policy', href:'/privacy-policy' },
  { label:'Terms',          href:'/terms' },
  { label:'Data Handling',  href:'/data-handling' },
]

const col: React.CSSProperties = { display:'flex', flexDirection:'column', gap:10 }
const lnk: React.CSSProperties = { fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#8A8AAA', textDecoration:'none', padding:'3px 0' }
const hdr: React.CSSProperties = { fontFamily:"var(--font-mono), monospace", fontSize:10, textTransform:'uppercase', letterSpacing:'0.1em', color:'#7E7EA2', marginBottom:14 }

export default function Footer() {
  return (
    <footer style={{ background:'#0A0A16', borderTop:'1px solid #1C1C34' }}>
      <div style={{ maxWidth:1440, margin:'0 auto', padding:'64px var(--gutter)' }}>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(180px,100%),1fr))', gap:48, marginBottom:48 }}>

          {/* Brand */}
          <div style={{ gridColumn:'span 1' }}>
            <Link href="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', marginBottom:16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/alffy-icon.svg" alt="" width={36} height={36} style={{ display: 'block', borderRadius: 8 }} />
              <span style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:14, color:'#E4E4F0' }}>Alffy (Alfinega)</span>
            </Link>
            <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:13, color:'#7E7EA2', lineHeight:1.7, marginBottom:16, maxWidth:200 }}>
              Web design, SEO, branding & creative media for businesses across Uganda and East Africa.
            </p>
            <a href="mailto:contact@alfinega.com" style={{ ...lnk, color:'var(--blue-bright)', display:'block', marginBottom:6 }}>contact@alfinega.com</a>
            <a href="tel:+256747113059" style={{ ...lnk, display:'block', marginBottom:6 }}>+256 747 113 059</a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ ...lnk, fontSize:12 }}>{SITE.street}, Makindye, Kampala, Uganda</a>
            <div style={{ display:'flex', gap:8, marginTop:16, flexWrap:'wrap' }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="foot-social"
                  style={{ width:40, height:40, borderRadius:10, border:'1px solid #1C1C34', display:'flex', alignItems:'center', justifyContent:'center', color:'#7E7EA2', transition:'color 0.2s,border-color 0.2s' }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div style={col}>
            <p style={hdr}>Services</p>
            {SERVICES.map(l => <Link key={l.href} href={l.href} style={lnk} className="foot-link">{l.label}</Link>)}
          </div>

          {/* Company */}
          <div style={col}>
            <p style={hdr}>Company</p>
            {COMPANY.map(l => <Link key={l.href} href={l.href} style={lnk} className="foot-link">{l.label}</Link>)}
          </div>

          {/* Newsletter */}
          <div>
            <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:13, color:'#7E7EA2', lineHeight:1.7, marginBottom:14 }}>
              Monthly insights on design, SEO & digital marketing.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div style={{ borderTop:'1px solid #111120', paddingTop:24, display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:12 }}>
          <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:11, color:'#7E7EA2' }}>
            © {new Date().getFullYear()} Alffy (Alfinega). Est. 2025. All rights reserved.
          </p>
          <div style={{ display:'flex', gap:20 }}>
            {LEGAL.map(l => <Link key={l.href} href={l.href} style={{ ...lnk, fontSize:11, fontFamily:"var(--font-mono), monospace", textTransform:'uppercase', letterSpacing:'0.05em' }}>{l.label}</Link>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
