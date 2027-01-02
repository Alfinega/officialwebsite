/**
 * ProjectCard — portfolio card with a browser-frame preview.
 * Server component (no JS). Shows project.image when set; otherwise draws a
 * lightweight mock of the site's hero in the project's accent colour.
 */
import Image from 'next/image'
import type { Project } from '@/lib/projects'
import { hostOf } from '@/lib/projects'

export default function ProjectCard({ p, headingLevel = 3, wide = false }: { p: Project; headingLevel?: 2 | 3; /** Two cards to a row instead of three: ask for a larger picture */ wide?: boolean }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="work-card">
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="work-frame">
        <span className="sr-only">{p.name} website (opens in a new tab): </span>
        <div className="work-bar" aria-hidden="true">
          <span /><span /><span />
          <em>{hostOf(p.url)}</em>
        </div>
        <div className={p.image ? 'work-shot skel-bg' : 'work-shot'} style={{ ['--accent' as string]: p.accent }}>
          {p.image ? (
            <>
              <Image src={p.image} alt={`${p.name} homepage on desktop`} fill sizes={wide ? '(max-width: 720px) 100vw, 50vw' : '(max-width: 700px) 100vw, 33vw'} style={{ objectFit: 'cover', objectPosition: 'top' }} />
              {p.mobileImage && (
                <span className="work-phone skel-bg">
                  <Image src={p.mobileImage} alt={`${p.name} homepage on a phone`} fill sizes={wide ? '170px' : '90px'} style={{ objectFit: 'cover', objectPosition: 'top' }} />
                </span>
              )}
            </>
          ) : (
            <div className="work-mock" aria-hidden="true">
              <div className="work-mock-nav"><b /><i /><i /><i /></div>
              <p className="work-mock-kicker">{p.sector}</p>
              <p className="work-mock-title">{p.name}</p>
              <div className="work-mock-cta"><b /><i /></div>
              <div className="work-mock-grid"><i /><i /><i /></div>
            </div>
          )}
          <span className="work-visit">Visit site ↗</span>
        </div>
      </a>
      <div style={{ padding: '18px 20px 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
          {[...new Set([p.sector, ...p.tags])].map(t => <span key={t} className="chip">{t}</span>)}
        </div>
        <H style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--text)', marginBottom: 4 }}>{p.name}</H>
        <p style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 13, color: 'var(--text-dimmer)', marginBottom: 10, letterSpacing: '0.04em' }}>{p.location}</p>
        <p style={{ fontSize: 16, color: 'var(--text-faint)', lineHeight: 1.65 }}>{p.desc}</p>
      </div>
    </article>
  )
}
