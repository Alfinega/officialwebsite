import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMeta, SITE } from '@/lib/site'
import PageHero from '@/components/sections/PageHero'
import { breadcrumbLd } from '@/lib/schema'

// Service 02 — added 2026-12-12 (CHG-2026-12-12-05)
export const metadata: Metadata = pageMeta({
  path: '/services/app-design',
  title: 'Web, Mobile & Desktop App Design',
  description: 'UX and UI design for web apps, Android and iOS apps, and Windows, macOS and Linux desktop software. Research, prototypes and developer-ready design systems from Kampala, Uganda.',
})

const PLATFORMS = [
  {
    k: 'Web apps',
    t: 'Dashboards, portals and SaaS',
    b: 'School management systems, client portals, booking and payment flows, admin dashboards and internal tools that run in any browser.',
    items: ['Responsive from 360 px phones to wide monitors', 'Data tables, filters and reports people can actually read', 'Roles and permissions designed in from the start'],
  },
  {
    k: 'Mobile apps',
    t: 'Android and iOS',
    b: 'Native-feeling apps that follow Material Design on Android and Apple’s Human Interface Guidelines on iOS, designed for the phones your users really own.',
    items: ['Designed for budget Android phones and patchy connections', 'Offline and low-data states, not just the happy path', 'Mobile Money and USSD-style flows where they fit'],
  },
  {
    k: 'Desktop apps',
    t: 'Windows, macOS and Linux',
    b: 'Software for offices, schools and clinics that people use all day: point-of-sale, records, inventory and productivity tools.',
    items: ['Keyboard-first workflows for heavy daily use', 'Dense layouts that stay calm and scannable', 'Platform conventions for menus, windows and shortcuts'],
  },
]

const DELIVERABLES = [
  'Discovery workshop and user interviews',
  'User journeys and task flows',
  'Information architecture and navigation map',
  'Low-fidelity wireframes for every key screen',
  'High-fidelity UI in Figma, light and dark themes',
  'Clickable prototype you can test on a real phone',
  'Design system: colours, type, spacing, components',
  'Accessibility checks against WCAG 2.2 AA',
  'Usability testing with 5 real users per round',
  'Developer handoff: specs, assets, states and edge cases',
]

const PROCESS = [
  { n: '01', t: 'Discover', b: 'We interview the people who will use the app, map what they do today, and agree on the few outcomes the first version must achieve. You get a one-page brief before any design starts.' },
  { n: '02', t: 'Structure', b: 'User flows and wireframes for every key task. This is where most problems are cheapest to fix, so we test the flow before we make it pretty.' },
  { n: '03', t: 'Design', b: 'High-fidelity screens built on a component system, so every new screen looks like it belongs and developers reuse rather than rebuild.' },
  { n: '04', t: 'Prototype and test', b: 'A clickable prototype goes in front of real users. We watch where they hesitate, fix it, and test again.' },
  { n: '05', t: 'Hand off', b: 'Developers receive annotated screens, every state (empty, loading, error, offline), exported assets and a walkthrough call. We stay available during the build.' },
]

const ENGAGEMENTS = [
  { name: 'Design sprint', fit: 'Validate an idea fast', points: ['1–2 weeks', 'Core user flow', 'Clickable prototype', 'Test with 5 users', 'Go / change / stop recommendation'] },
  { name: 'Full app design', fit: 'Ready for development', points: ['Discovery to handoff', 'All screens and states', 'Design system', 'Two rounds of user testing', 'Developer support during build'], hot: true },
  { name: 'Redesign', fit: 'An app people struggle with', points: ['UX audit of the current app', 'Prioritised fix list', 'Redesigned key flows', 'Migration-friendly components', 'Before-and-after testing'] },
]

const FAQ = [
  { q: 'Do you also build the app?', a: 'Our development team can take the design into production, or we hand off to your own developers. Ask for a combined quote if you want both.' },
  { q: 'How much does app design cost?', a: 'It depends on the number of screens, platforms and user groups. After a free discovery call we send a fixed quote in UGX, so the price does not move during the project.' },
  { q: 'Which tools do you use?', a: 'Figma for design and prototypes, with files you own at the end. Specs and assets export directly for web, Android, iOS and desktop frameworks.' },
  { q: 'Can you design for low-end phones and slow internet?', a: 'Yes, and we treat it as a requirement, not an afterthought. We design and test for small screens, limited storage, data costs and dropped connections.' },
  { q: 'Who owns the designs?', a: 'You do. Once the project is paid in full, all design files, the design system and assets are yours.' },
]

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}
const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'App design (UX/UI)',
  name: 'Web, Mobile & Desktop App Design',
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: 'Uganda',
  url: `${SITE.url}/services/app-design`,
}

const h2 = { fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 'clamp(1.3rem, 2.4vw, 1.6rem)', color: 'var(--text)', marginBottom: 20 } as const

export default function AppDesignPage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceLd, faqLd, breadcrumbLd([['Services', '/services'], ['Web, Mobile & Desktop App Design', '/services/app-design']])]) }} />
      <PageHero
        eyebrow="Service 02"
        title={<>Web, Mobile &amp;<br /><span style={{ color: '#2C6FED' }}>Desktop App Design.</span></>}
        subtitle="Software people understand on first use. We research, design, prototype and test the interfaces of web apps, Android and iOS apps, and desktop software, then hand developers everything they need to build it."
        variant="svc-app"
      />

      <div className="container" style={{ maxWidth: 1100, paddingTop: 56, paddingBottom: 88 }}>

        <section style={{ marginBottom: 72 }} aria-labelledby="platforms">
          <h2 id="platforms" style={h2}>Three platforms, one design system</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 14 }}>
            {PLATFORMS.map(p => (
              <article key={p.k} style={{ padding: 24, border: '1px solid var(--border)', borderRadius: 16, background: 'var(--surface)' }}>
                <p className="chip" style={{ marginBottom: 14 }}>{p.k}</p>
                <h3 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 19, color: 'var(--text)', marginBottom: 8 }}>{p.t}</h3>
                <p style={{ fontSize: 14.5, color: 'var(--text-faint)', lineHeight: 1.7, marginBottom: 16 }}>{p.b}</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 8 }}>
                  {p.items.map(i => (
                    <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.55 }}>
                      <span aria-hidden="true" style={{ color: 'var(--blue-bright)' }}>✓</span>{i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 72 }} aria-labelledby="deliverables">
          <h2 id="deliverables" style={h2}>What you receive</h2>
          <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 10 }}>
            {DELIVERABLES.map(d => (
              <li key={d} style={{ display: 'flex', gap: 10, padding: '14px 16px', border: '1px solid var(--border)', borderRadius: 10, background: 'var(--surface)', fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.55 }}>
                <span aria-hidden="true" style={{ color: 'var(--blue-bright)' }}>✓</span>{d}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 72 }} aria-labelledby="engagements">
          <h2 id="engagements" style={h2}>Ways to work with us</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 14 }}>
            {ENGAGEMENTS.map(e => (
              <div key={e.name} style={{ position: 'relative', padding: '26px 24px', border: `1px solid ${e.hot ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 16, background: e.hot ? 'rgba(44,111,237,0.05)' : 'var(--surface)' }}>
                {e.hot && <span style={{ position: 'absolute', top: -11, left: 20, background: 'var(--blue)', color: '#fff', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, fontSize: 10, padding: '3px 12px', borderRadius: 100 }}>MOST CHOSEN</span>}
                <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 11, color: 'var(--text-dimmer)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{e.fit}</p>
                <h3 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--text)', marginBottom: 6 }}>{e.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-dimmer)', marginBottom: 18 }}>Fixed quote in UGX after a free discovery call</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 8, marginBottom: 22 }}>
                  {e.points.map(pt => <li key={pt} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--text-soft)' }}><span aria-hidden="true" style={{ color: 'var(--blue-bright)' }}>✓</span>{pt}</li>)}
                </ul>
                <Link href="/contact" className={e.hot ? 'btn-primary' : 'btn-ghost'} style={{ width: '100%' }}>Request a quote</Link>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 72 }} aria-labelledby="process">
          <h2 id="process" style={h2}>How an app design project runs</h2>
          <ol style={{ listStyle: 'none' }}>
            {PROCESS.map((p, i) => (
              <li key={p.n} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 18 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid var(--border)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 13, color: 'var(--blue-bright)' }}>{p.n}</span>
                  {i < PROCESS.length - 1 && <span aria-hidden="true" style={{ width: 1, flex: 1, minHeight: 28, background: 'var(--border)', margin: '4px 0' }} />}
                </div>
                <div style={{ paddingBottom: 26 }}>
                  <h3 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--text)', marginBottom: 6 }}>{p.t}</h3>
                  <p style={{ fontSize: 14.5, color: 'var(--text-faint)', lineHeight: 1.75 }}>{p.b}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ marginBottom: 64 }} aria-labelledby="faq">
          <h2 id="faq" style={h2}>Questions clients ask</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {FAQ.map(f => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div style={{ padding: 'clamp(28px, 5vw, 48px)', border: '1px solid var(--border)', borderRadius: 20, background: 'radial-gradient(120% 140% at 100% 0%, rgba(44,111,237,0.12), transparent 60%), var(--surface)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 6 }}>Have an app idea or an app people struggle with?</h2>
            <p style={{ fontSize: 15, color: 'var(--text-faint)' }}>Tell us what it should do. We reply within one working day.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ minHeight: 52, padding: '0 28px' }}>Start a project</Link>
            <a href={SITE.whatsappHref("Hello Alffy, I'd like to ask about app design.")} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ minHeight: 52, padding: '0 28px' }}>WhatsApp us</a>
          </div>
        </div>
      </div>
    </div>
  )
}
