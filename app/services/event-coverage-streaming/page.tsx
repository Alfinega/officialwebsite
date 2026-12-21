import type { Metadata } from 'next'
import Link from 'next/link'
import { pageMeta, SITE } from '@/lib/site'
import PageHero from '@/components/sections/PageHero'
import { breadcrumbLd } from '@/lib/schema'

// Service 06 — added 2026-12-12 (CHG-2026-12-12-09)
// On-the-day photo + video crew and live streaming. Post-production-only work stays under Service 05 (media-production).
export const metadata: Metadata = pageMeta({
  path: '/services/event-coverage-streaming',
  title: 'Event Coverage & Live Streaming',
  description: 'Event photography, multi-camera video coverage and live streaming to YouTube, Facebook or a private link for weddings, conferences, graduations, church services and launches in Kampala and across Uganda.',
})

const COVERAGE = [
  {
    k: 'Photography',
    t: 'Every moment that matters',
    b: 'Candid and posed photos of the people, the speeches, the details and the crowd, edited for colour and consistency so the full set looks like one story.',
    items: ['Shot list agreed with you before the day', 'Group and VIP photos organised on site', 'Edited high-resolution files plus web-ready copies'],
  },
  {
    k: 'Video coverage',
    t: 'The day, filmed properly',
    b: 'Single or multi-camera filming with clean audio from the sound system or dedicated microphones, edited into the cuts you will actually use.',
    items: ['Highlight film for sharing', 'Full-length recording of speeches or sessions', 'Short vertical clips for Instagram, TikTok and WhatsApp Status'],
  },
  {
    k: 'Live streaming',
    t: 'Everyone can be there',
    b: 'A live broadcast for guests who cannot travel, members abroad or a wider online audience, with titles, speaker names and your branding on screen.',
    items: ['YouTube, Facebook or a private, unlisted link', 'Venue internet tested beforehand, with a backup plan', 'Recording kept and delivered after the stream'],
  },
]

const EVENTS = [
  'Weddings and introductions (kwanjula, kuhingira)', 'Conferences and workshops', 'Graduations and school events', 'Church services and crusades',
  'Product and business launches', 'Corporate dinners and award nights', 'NGO field events and community meetings', 'Burials and memorial services, for family abroad',
]

const DELIVERABLES = [
  'Pre-event call and written run-of-show',
  'Venue visit and internet test for live streams',
  'Edited photo gallery with a private download link',
  'Highlight film, ready for social media',
  'Full-length video of key sessions or speeches',
  'Vertical short clips for Reels, TikTok and Status',
  'Live stream with lower-third titles and your logo',
  'Stream recording delivered after the event',
  'Selected preview photos for same-day posting, on request',
  'Files you own, licensed for your own use',
]

const PACKAGES = [
  { name: 'Photo coverage', fit: 'Capture the day', points: ['Professional photographer', 'Agreed shot list', 'Edited gallery', 'Private download link', 'Web-ready copies for social media'] },
  { name: 'Photo + video', fit: 'Relive it and share it', points: ['Photographer and videographer', 'Highlight film', 'Full-length recording of key moments', 'Short vertical clips', 'Edited photo gallery'] },
  { name: 'Full coverage + live stream', fit: 'For people who cannot be there', points: ['Photo and video crew', 'Live stream to your chosen platform', 'Venue internet test and backup plan', 'On-screen titles and branding', 'Stream recording, highlight film and gallery'], hot: true },
]

const PROCESS = [
  { n: '01', t: 'Brief', b: 'A short call about the event: date, venue, schedule, the people who must be photographed and what you want to receive afterwards. You get a quote for that event in UGX.' },
  { n: '02', t: 'Plan', b: 'We agree a run-of-show and shot list. For live streams we visit or call the venue, test the internet connection, check power and sound, and plan a backup.' },
  { n: '03', t: 'On the day', b: 'The crew arrives early to set up and test. We work quietly around your programme, coordinate with the MC and sound team, and keep the stream running.' },
  { n: '04', t: 'Edit', b: 'Photos are selected and colour-corrected; video is cut into the highlight film, full-length recording and short clips agreed in the brief.' },
  { n: '05', t: 'Deliver', b: 'Everything arrives through a private download link on the dates agreed in your quote. Stream recordings stay available on your channel.' },
]

const FAQ = [
  { q: 'How much does event coverage cost?', a: 'It depends on the length of the event, the number of photographers and cameras, whether you need a live stream, and travel outside Kampala. After a short call we send a fixed quote in UGX for your event.' },
  { q: 'Which platforms can you stream to?', a: 'YouTube, Facebook, or a private unlisted link you share only with invited guests. For hybrid conferences we can also feed the stream into a video-call platform so remote participants can join.' },
  { q: 'What if the venue internet fails?', a: 'We test the connection before the day and plan a backup. The event is also recorded locally the whole time, so nothing is lost even if the stream drops, and the full recording is delivered afterwards.' },
  { q: 'When do we receive the photos and videos?', a: 'Delivery dates are written into your quote before the event. If you need a few photos to post on the day, ask and we will arrange same-day previews.' },
  { q: 'Do you cover events outside Kampala?', a: 'Yes. We cover events across Uganda; travel and accommodation for the crew are included in the quote so there are no surprises.' },
  { q: 'Can you do aerial or drone shots?', a: 'Ask us. Drone flights depend on the venue’s permission and Uganda Civil Aviation Authority rules, so we confirm whether aerial footage is possible for your event before including it in the quote.' },
  { q: 'Who owns the photos and videos?', a: 'You receive the edited files for your own personal or business use. We only use images from your event in our portfolio if you agree.' },
]

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}
const serviceLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Event photography, videography and live streaming',
  name: 'Event Coverage & Live Streaming',
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: 'Uganda',
  url: `${SITE.url}/services/event-coverage-streaming`,
}

const h2 = { fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 'clamp(1.3rem, 2.4vw, 1.6rem)', color: 'var(--text)', marginBottom: 20 } as const

export default function EventCoveragePage() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceLd, faqLd, breadcrumbLd([['Services', '/services'], ['Event Coverage & Live Streaming', '/services/event-coverage-streaming']])]) }} />
      <PageHero
        eyebrow="Service 06"
        title={<>Event Coverage &amp;<br /><span style={{ color: '#2C6FED' }}>Live Streaming.</span></>}
        subtitle="Your event, captured and broadcast. A photo and video crew on the day, a live stream for everyone who cannot be in the room, and edited photos and films that keep the story going long after."
        variant="svc-event"
      />

      <div className="container" style={{ maxWidth: 1100, paddingTop: 56, paddingBottom: 88 }}>

        <section style={{ marginBottom: 72 }} aria-labelledby="coverage">
          <h2 id="coverage" style={h2}>One crew, three ways to keep the moment</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 14 }}>
            {COVERAGE.map(p => (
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

        <section style={{ marginBottom: 72 }} aria-labelledby="events">
          <h2 id="events" style={h2}>Events we cover</h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {EVENTS.map(e => (
              <li key={e} style={{ padding: '10px 16px', border: '1px solid var(--border)', borderRadius: 100, background: 'var(--surface)', fontSize: 14, color: 'var(--text-soft)', lineHeight: 1.4 }}>{e}</li>
            ))}
          </ul>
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

        <section style={{ marginBottom: 72 }} aria-labelledby="packages">
          <h2 id="packages" style={h2}>Coverage options</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: 14 }}>
            {PACKAGES.map(e => (
              <div key={e.name} style={{ position: 'relative', padding: '26px 24px', border: `1px solid ${e.hot ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 16, background: e.hot ? 'rgba(44,111,237,0.05)' : 'var(--surface)' }}>
                {e.hot && <span style={{ position: 'absolute', top: -11, left: 20, background: 'var(--blue)', color: '#fff', fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, fontSize: 10, padding: '3px 12px', borderRadius: 100 }}>COMPLETE</span>}
                <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 11, color: 'var(--text-dimmer)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{e.fit}</p>
                <h3 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--text)', marginBottom: 6 }}>{e.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-dimmer)', marginBottom: 18 }}>Quoted per event in UGX</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 8, marginBottom: 22 }}>
                  {e.points.map(pt => <li key={pt} style={{ display: 'flex', gap: 8, fontSize: 14, color: 'var(--text-soft)' }}><span aria-hidden="true" style={{ color: 'var(--blue-bright)' }}>✓</span>{pt}</li>)}
                </ul>
                <Link href="/contact" className={e.hot ? 'btn-primary' : 'btn-ghost'} style={{ width: '100%' }}>Check your date</Link>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 72 }} aria-labelledby="process">
          <h2 id="process" style={h2}>How a covered event runs</h2>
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
          <p style={{ marginTop: 20, fontSize: 14, color: 'var(--text-faint)', lineHeight: 1.7 }}>
            Planning a stream yourself? Read our <Link href="/blog/live-streaming-event-checklist-uganda" style={{ color: 'var(--blue-bright)', textDecoration: 'underline', textUnderlineOffset: 3 }}>live streaming checklist for events in Uganda</Link>.
            Need editing, animation or retouching without on-site coverage? See <Link href="/services/media-production" style={{ color: 'var(--blue-bright)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Video, Animation &amp; Image Editing</Link>.
          </p>
        </section>

        <div style={{ padding: 'clamp(28px, 5vw, 48px)', border: '1px solid var(--border)', borderRadius: 20, background: 'radial-gradient(120% 140% at 100% 0%, rgba(44,111,237,0.12), transparent 60%), var(--surface)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 6 }}>Have an event coming up?</h2>
            <p style={{ fontSize: 15, color: 'var(--text-faint)' }}>Send the date and venue. We confirm availability within one working day.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary" style={{ minHeight: 52, padding: '0 28px' }}>Book coverage</Link>
            <a href={SITE.whatsappHref("Hello Alffy, I'd like coverage for an event. Date: , Venue: ")} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ minHeight: 52, padding: '0 28px' }}>WhatsApp us</a>
          </div>
        </div>
      </div>
    </div>
  )
}
