import Link from 'next/link'
import ProjectCard from '@/components/work/ProjectCard'
import { PROJECTS, CLIENT_COUNT } from '@/lib/projects'

export default function PortfolioPreview() {
  const featured = PROJECTS.filter(p => p.featured).slice(0, 3)
  return (
    <section className="container" style={{ paddingBottom: 'clamp(64px, 9vw, 112px)' }} aria-labelledby="work-h">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 40 }}>
        <div>
          <p className="section-index">Selected work</p>
          <h2 id="work-h" className="section-title">Live.<br /><span style={{ color: 'var(--blue)' }}>Right now.</span></h2>
        </div>
        <Link href="/portfolio" className="btn-ghost">
          See all {CLIENT_COUNT} client sites
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
      <div className="work-grid" data-count={featured.length}>
        {featured.map(p => <ProjectCard key={p.slug} p={p} wide={featured.length === 2} />)}
      </div>
    </section>
  )
}
