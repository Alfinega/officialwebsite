import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { pageMeta, SITE } from '@/lib/site'
import ContactForm from '@/components/ui/ContactForm'
import PageHero from '@/components/sections/PageHero'
import { SOCIALS } from '@/lib/socials'

export const metadata: Metadata = pageMeta({
  path: '/contact',
  title: 'Contact Us',
  description: 'Get in touch with Alffy — start a project or request a quote. Based in Kampala, Uganda.',
})

const ICONS: Record<string, React.ReactNode> = {
  Email: <path d="M3 6.5h18v11H3zM3 7l9 6 9-6" />,
  Phone: <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 005.1 5.1l1.3-2 4 1.5v3a2 2 0 01-2.2 2A16.5 16.5 0 014.6 5.7a2 2 0 012-2.2z" />,
  Location: <><path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0113 0c0 5.2-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  Response: <path d="M4 5.5h16v10H9l-5 4z" />,
  Hours: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
}

// CHG-2026-12-13-02 — map and social sections.
// CHG-2026-12-13-03 — map now pins the Google Business Profile location (Barracks Drive, Makindye).
// CHG-2026-12-13-04 — Google's own embed for the business profile (shows the Alffy place card, not just a pin).
const MAP_EMBED = SITE.mapsEmbed
const MAP_LINK = SITE.mapsUrl

/** Handle shown under each network name, derived from the profile URL. */
function handle(label: string, href: string) {
  if (label === 'WhatsApp') return SITE.phoneDisplay
  const last = href.replace(/\/+$/, '').split('/').pop() || ''
  return label === 'LinkedIn' ? `/company/${last}` : `@${last.replace(/^@/, '')}`
}

const SOCIAL_BLURB: Record<string, string> = {
  Instagram: 'Recent work and behind the scenes',
  Facebook: 'News, offers and client launches',
  X: 'Quick updates and tips',
  TikTok: 'Short videos of our work and tips',
  LinkedIn: 'Company news and hiring',
  WhatsApp: 'Fastest way to reach us',
}

const sectionTitle: React.CSSProperties = { fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:'clamp(1.4rem, 2.6vw, 2rem)', color:'#fff', letterSpacing:'-0.01em', marginBottom:8 }
const sectionLead: React.CSSProperties = { fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'#9A9AB8', lineHeight:1.6, marginBottom:24, maxWidth:560 }
const eyebrow: React.CSSProperties = { fontFamily:"var(--font-mono), monospace", fontSize:11, color:'var(--blue-bright)', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:10 }

const INFO = [
  { label: 'Email',    value: SITE.email,                 href: `mailto:${SITE.email}` },
  { label: 'Phone',    value: SITE.phoneDisplay,          href: `tel:${SITE.phoneE164}` },
  { label: 'Location', value: `${SITE.street}, Makindye, Kampala`, href: SITE.mapsUrl },
  { label: 'Hours',    value: SITE.hours.label,            href: null },
  { label: 'Response', value: 'Within one working day',    href: null },
]

export default function ContactPage() {
  return (
    <div style={{ minHeight:'100vh' }}>
      <JsonLd data={[webPageLd('ContactPage', '/contact', 'Contact Alffy (Alfinega)', 'Call, WhatsApp, email or visit us on Barracks Drive, Makindye, Kampala.'), breadcrumbLd([['Contact', '/contact']])]} />
      <PageHero
        eyebrow="Get In Touch"
        title={<>{"Let's build something"}<br /><span style={{ color:'#2C6FED' }}>great together.</span></>}
        subtitle="Tell us about your project. We reply within one working day with a clear next step."
        variant="contact"
      />
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'56px var(--gutter) 80px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(340px,100%),1fr))', gap:'clamp(40px,6vw,72px)', alignItems:'start' }}>
          <ContactForm />
          <div>
            <div style={{ display:'flex', flexDirection:'column', gap:16, marginBottom:32 }}>
              {INFO.map(i => (
                <div key={i.label} style={{ display:'flex', alignItems:'center', gap:16, padding:'18px 20px', border:'1px solid #1C1C34', borderRadius:12, background:'#0A0A16' }}>
                  <span aria-hidden="true" style={{ width:40, height:40, borderRadius:10, display:'grid', placeItems:'center', background:'rgba(44,111,237,0.08)', color:'var(--blue-bright)', flexShrink:0 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ICONS[i.label]}</svg></span>
                  <div>
                    <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:10, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:4 }}>{i.label}</p>
                    {i.href
                      ? <a href={i.href} {...(i.href.startsWith('http') ? { target:'_blank', rel:'noopener noreferrer' } : {})} style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:15, color:'var(--blue-bright)', textDecoration:'none' }}>{i.value}</a>
                      : <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:14, color:'#E4E4F0' }}>{i.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>
            <a href={SITE.whatsappHref()} target="_blank" rel="noopener noreferrer" style={{ display:'flex', alignItems:'center', gap:12, padding:'16px 20px', borderRadius:12, background:'linear-gradient(135deg,#075E54,#128C7E)', textDecoration:'none' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <div>
                <p style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:14, color:'#fff' }}>Message us on WhatsApp</p>
                <p style={{ fontFamily:"var(--font-outfit), sans-serif", fontSize:12, color:'rgba(255,255,255,0.7)' }}>Fastest response</p>
              </div>
            </a>
          </div>
        </div>

        {/* Map — CHG-2026-12-13-02 */}
        <section aria-labelledby="contact-map-h" style={{ marginTop:'clamp(56px,8vw,96px)' }}>
          <p style={eyebrow}>Find us</p>
          <h2 id="contact-map-h" style={sectionTitle}>Find us on Barracks Drive, Makindye.</h2>
          <p style={sectionLead}>Our office is open {SITE.hours.label}. We also meet clients across Kampala and work with businesses all over Uganda and East Africa — call or WhatsApp before visiting so we can agree on a time.</p>
          <div className="skel-bg" style={{ position:'relative', borderRadius:16, overflow:'hidden', border:'1px solid #1C1C34', backgroundColor:'#0A0A16', width:'100%', height:'clamp(280px, 42vw, 480px)' }}>
            <iframe
              title="Map showing Alffy (Alfinega), Barracks Drive, Makindye, Kampala"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{ position:'absolute', inset:0, width:'100%', height:'100%', border:0, filter:'grayscale(0.25) contrast(1.05)' }}
            />
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12, marginTop:16 }}>
            <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">Open in Google Maps</a>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost">Call {SITE.phoneDisplay}</a>
          </div>
        </section>

        {/* Social — CHG-2026-12-13-02 */}
        <section aria-labelledby="contact-social-h" style={{ marginTop:'clamp(56px,8vw,96px)' }}>
          <p style={eyebrow}>Follow us</p>
          <h2 id="contact-social-h" style={sectionTitle}>Find Alffy on social media.</h2>
          <p style={sectionLead}>See new projects, tips and offers, or send us a message on the network you already use.</p>
          <ul style={{ listStyle:'none', margin:0, padding:0, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap:14 }}>
            {SOCIALS.map(s => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer"
                  className="contact-social-card"
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'18px 20px', border:'1px solid #1C1C34', borderRadius:12, background:'#0A0A16', textDecoration:'none', height:'100%' }}>
                  <span aria-hidden="true" style={{ width:44, height:44, borderRadius:12, display:'grid', placeItems:'center', background:'rgba(44,111,237,0.10)', color:'#fff', flexShrink:0 }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d={s.d} /></svg>
                  </span>
                  <span style={{ minWidth:0 }}>
                    <span style={{ display:'block', fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:15, color:'#fff' }}>{s.label}</span>
                    <span style={{ display:'block', fontFamily:"var(--font-outfit), sans-serif", fontSize:13, color:'var(--blue-bright)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{handle(s.label, s.href)}</span>
                    <span style={{ display:'block', fontFamily:"var(--font-outfit), sans-serif", fontSize:12, color:'#8A8AAA', marginTop:2 }}>{SOCIAL_BLURB[s.label]}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
