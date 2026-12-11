/**
 * TestimonialsSection — CHG-2026-12-11-09
 *
 * Shows only testimonials marked `verified: true`. A testimonial is verified when
 * the client is real, agreed in writing to be quoted, and the numbers in the quote
 * are theirs. With none verified, the section renders nothing.
 *
 * The three quotes below were live on the homepage before this change. None of the
 * three companies appears in the portfolio, so they are hidden until the CEO confirms
 * them (brain/RISKS.md R-03). To show one, set verified: true — and add the client
 * to lib/projects.ts with a link so visitors can check it.
 *
 * Layout: a scroll-snap row on phones, a grid on desktop. No auto-scrolling marquee
 * (it moved text people were trying to read and ignored reduced-motion).
 */
import { SITE } from '@/lib/site'

type Testimonial = { quote: string; name: string; title: string; svc: string; verified: boolean }

const T: Testimonial[] = [
  { verified: false, svc: 'Web Design', name: 'Nakato Brenda', title: 'CEO, Savannah Foods Uganda',
    quote: 'Alffy redesigned our website from scratch. Within 6 weeks of launch, our inbound enquiries went from 4 a month to 23. The SEO work they layered on top has kept those numbers growing.' },
  { verified: false, svc: 'Branding', name: 'Ssekito Daniel', title: 'Founder, Kampala Honey Co.',
    quote: 'They delivered a complete brand identity — logo, guidelines, packaging templates, and social kit — in under two weeks. Our Jumia store conversions improved by 40% after the rebrand.' },
  { verified: false, svc: 'SEO', name: 'Achieng Faith', title: 'Marketing Manager, Pearl Clinics Kampala',
    quote: 'We hired Alffy for an SEO audit and ended up engaging them for 3 months. We went from page 3 to position 4 on Google for our main search term. Real, measurable difference.' },
]

const initials = (n: string) => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

export default function TestimonialsSection() {
  const list = T.filter(t => t.verified)
  if (list.length === 0) return null

  return (
    <section className="container" style={{ paddingBlock: 'clamp(56px, 8vw, 96px)' }} aria-labelledby="testimonials-h">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>
        <div>
          <p className="section-index">Client feedback</p>
          <h2 id="testimonials-h" className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>What clients say</h2>
        </div>
        <a href={`mailto:${SITE.email}?subject=Reference%20request`} style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 12, color: 'var(--text-faint)', textDecoration: 'none', borderBottom: '1px solid #2A2A4A', paddingBottom: 2 }}>
          References on request →
        </a>
      </div>
      <div className="quote-row">
        {list.map(t => (
          <figure key={t.name} className="quote-card">
            <span className="chip" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>{t.svc}</span>
            <blockquote style={{ fontSize: 15.5, color: 'var(--text-muted)', lineHeight: 1.75, flex: 1 }}>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: '50%', border: '2px solid var(--blue)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 12, color: 'var(--blue-bright)', flexShrink: 0 }}>{initials(t.name)}</span>
              <span>
                <span style={{ display: 'block', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{t.name}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono), monospace', fontSize: 11, color: 'var(--text-dimmer)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t.title}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
