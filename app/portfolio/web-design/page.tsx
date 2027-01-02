import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, webPageLd } from '@/lib/schema'
import { pageMeta } from '@/lib/site'
import Link from 'next/link'
import PageHero from '@/components/sections/PageHero'
import ProjectCard from '@/components/work/ProjectCard'
import { PROJECTS } from '@/lib/projects'

export const metadata: Metadata = pageMeta({
  path: '/portfolio/web-design',
  title: 'Web Design Portfolio',
  description: 'Websites designed and built by Alffy (Alfinega) for schools, NGOs and businesses in Uganda.',
})

export default function Page() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <JsonLd data={[webPageLd('CollectionPage', '/portfolio/web-design', 'Web Design Portfolio', 'Websites designed and built by Alffy for clients and for its own products.'), breadcrumbLd([['Work', '/portfolio'], ['Web Design', '/portfolio/web-design']])]} />
      <PageHero
        eyebrow="Portfolio"
        title="Web Design Portfolio"
        subtitle="Websites we have designed and built for clients in Uganda and DR Congo, and for our own products."
        variant="portfolio-web"
        height="42vh"
      />
      <div className="container" style={{ maxWidth: 1200, paddingTop: 48, paddingBottom: 80 }}>
        <Link href="/portfolio" style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, color: 'var(--text-dimmer)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 28 }}>← All work</Link>
        <div className="work-grid">
          {PROJECTS.map(p => <ProjectCard key={p.slug} p={p} headingLevel={2} />)}
        </div>
        <div style={{ marginTop: 56, textAlign: 'center' }}>
          <Link href="/contact" className="btn-primary" style={{ minHeight: 52, padding: '0 32px' }}>Start your website</Link>
        </div>
      </div>
    </div>
  )
}
