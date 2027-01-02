import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { SITE } from '@/lib/site'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import Image from 'next/image'
import PageHero from '@/components/sections/PageHero'

export const metadata: Metadata = pageMeta({
  path: '/about/team',
  title: 'The Team',
  description: 'Meet the leadership behind Alffy (Alfinega) — Mr. Mullo Nashiifu, CEO & Founder.',
})

const CEO = {
  name: 'Mullo Nashiifu',
  role: 'CEO & Founder',
  category: 'Leadership',
  photo: '/team/mullo-nashiifu.jpg',
  bio: 'Founded Alffy to bridge the gap between world-class digital craft and the East African market. Leads company vision, client strategy, and hands-on development — because the best agency founders never stop building.',
  tags: ['Strategy', 'Full-Stack Development', 'Business Growth'],
}

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono), monospace", fontSize: 13, color: '#7E7EA2',
  textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8,
}
const tagStyle = (active = false): React.CSSProperties => ({
  fontFamily: "var(--font-mono), monospace", fontSize: 13,
  padding: '4px 11px', borderRadius: 100,
  border: `1px solid ${active ? 'rgba(212,168,67,0.35)' : '#1C1C34'}`,
  color: active ? '#D4A843' : '#7E7EA2',
  textTransform: 'uppercase', letterSpacing: '0.06em',
})

export default function TeamPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <JsonLd data={[webPageLd('AboutPage', '/about/team', 'The Team', 'The leadership behind Alffy (Alfinega).'), breadcrumbLd([['About', '/about'], ['The Team', '/about/team']]), { '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE.url}/#founder`, name: 'Mullo Nashiifu', honorificPrefix: 'Mr.', jobTitle: 'CEO & Founder', image: `${SITE.url}/team/mullo-nashiifu.jpg`, worksFor: { '@id': `${SITE.url}/#business` }, url: `${SITE.url}/about/team` }]} />
      <PageHero
        eyebrow="Leadership Team"
        title={<>The people<br /><span style={{ color: '#2C6FED' }}>behind the work.</span></>}
        subtitle="Led by our founder. Every project handled directly, no outsourcing, no account managers who barely know your brief."
        variant="about-team"
        height="46vh"
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '56px var(--gutter) 80px' }}>

        {/* CEO — featured, full-width */}
        <article style={{
          border: '1px solid rgba(212,168,67,0.25)', borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(212,168,67,0.05), rgba(10,10,22,1) 60%)',
          padding: '36px var(--gutter)', marginBottom: 24,
          display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start',
        }}>
          <div className="skel-bg" style={{
            position: 'relative', width: 140, height: 140, borderRadius: 18,
            overflow: 'hidden', flexShrink: 0, backgroundColor: '#10101E',
            border: '1px solid rgba(212,168,67,0.3)',
          }}>
            <Image src={CEO.photo} alt={CEO.name} fill sizes="140px" style={{ objectFit: 'cover' }} />
          </div>

          <div style={{ flex: 1, minWidth: 260 }}>
            <p style={{ ...labelStyle, color: '#D4A843' }}>{CEO.category}</p>
            <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 800, fontSize: 'clamp(1.7rem,3vw,2.3rem)', color: '#E4E4F0', marginBottom: 4, letterSpacing: '-0.02em' }}>
              {CEO.name}
            </h2>
            <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, color: 'var(--blue-bright)', marginBottom: 16 }}>{CEO.role}</p>
            <p style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: 16, color: '#9A9ABB', lineHeight: 1.8, maxWidth: 620, marginBottom: 18 }}>
              {CEO.bio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {CEO.tags.map(t => <span key={t} style={tagStyle(true)}>{t}</span>)}
            </div>
          </div>
        </article>

        {/* Hiring note */}
        <div style={{ marginTop: 40, padding: '28px 32px', border: '1px solid rgba(44,111,237,0.2)', borderRadius: 16, background: 'rgba(44,111,237,0.04)' }}>
          <p style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700, fontSize: 17, color: '#E4E4F0', marginBottom: 8 }}>We are hiring</p>
          <p style={{ fontFamily: "var(--font-outfit), sans-serif", fontSize: 16, color: '#8A8AAA', lineHeight: 1.75, marginBottom: 16 }}>
            We are looking for a Junior Web Developer, Graphic Designer, and SEO & Content Specialist to join the team in Kampala.
          </p>
          <Link href="/careers" style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 600, fontSize: 15, color: 'var(--blue-bright)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            See open roles
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
