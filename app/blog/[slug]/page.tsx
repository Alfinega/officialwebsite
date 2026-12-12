import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/sections/PageHero'
import ShareBar from '@/components/blog/ShareBar'
import { pageMeta, SITE } from '@/lib/site'
import { getAllPosts, getPost, getRelated, formatDate, CATEGORY_META, SCENE_BY_SLUG } from '@/lib/blog'

// Every article is pre-rendered at build time from content/blog/*.md — CHG-2026-12-12-06
export const dynamicParams = false
export function generateStaticParams() { return getAllPosts().map(p => ({ slug: p.slug })) }

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = getPost(slug)
  if (!p) return {}
  const meta = pageMeta({ path: `/blog/${p.slug}`, title: p.title, description: p.description, type: 'article', publishedTime: p.date })
  return { ...meta, openGraph: { ...meta.openGraph, ...(p.updated ? { modifiedTime: p.updated } : {}), section: p.category, tags: p.tags } as Metadata['openGraph'] }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const p = getPost(slug)
  if (!p) notFound()
  const cat = CATEGORY_META[p.category]
  const related = getRelated(p.slug, 3)
  const url = `${SITE.url}/blog/${p.slug}`
  const toc = p.headings.filter(h => h.level === 2)

  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: p.title, description: p.description, url, mainEntityOfPage: url,
      datePublished: p.date, dateModified: p.updated ?? p.date,
      wordCount: p.words, articleSection: p.category, keywords: p.tags.join(', '), inLanguage: 'en-UG',
      image: `${SITE.url}${SITE.ogImage}`,
      author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      publisher: { '@id': `${SITE.url}/#business` },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog` },
        { '@type': 'ListItem', position: 3, name: p.title, item: url },
      ],
    },
  ]

  return (
    <div style={{ minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={`${p.category} · ${p.minutes} min read`} title={p.title} variant={SCENE_BY_SLUG[p.slug] ?? cat.scene} height="46vh" compact3d />

      <div className="container article-layout">
        <aside className="article-aside" aria-label="On this page">
          {toc.length > 2 && (
            <nav className="toc">
              <p className="toc-title">On this page</p>
              <ol>{toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
            </nav>
          )}
        </aside>

        <article className="article-main">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/blog">Blog</Link><span aria-hidden="true">/</span><span>{p.category}</span>
          </nav>
          <p className="article-dek">{p.description}</p>
          <div className="article-meta">
            <span>By the Alffy team</span>
            <span aria-hidden="true">·</span>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            {p.updated && p.updated !== p.date && (<><span aria-hidden="true">·</span><span>Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time></span></>)}
          </div>

          {toc.length > 2 && (
            <details className="toc toc-inline">
              <summary>On this page</summary>
              <ol>{toc.map(h => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
            </details>
          )}

          <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />

          {p.tags.length > 0 && (
            <ul className="article-tags" aria-label="Topics">{p.tags.map(t => <li key={t} className="chip">{t}</li>)}</ul>
          )}

          <ShareBar url={url} title={p.title} />

          <section className="article-cta" aria-labelledby="cta-h">
            <p className="section-index" style={{ marginBottom: 8 }}>{cat.service.label}</p>
            <h2 id="cta-h">Want this done for your business?</h2>
            <p>{cat.service.pitch}</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href={cat.service.href} className="btn-primary">See the service</Link>
              <a href={SITE.whatsappHref(`Hello Alffy, I read "${p.title}" and I'd like to talk.`)} target="_blank" rel="noopener noreferrer" className="btn-ghost">Ask on WhatsApp</a>
            </div>
          </section>
        </article>
      </div>

      {related.length > 0 && (
        <section className="container" style={{ maxWidth: 1200, paddingBottom: 96 }} aria-labelledby="more-h">
          <h2 id="more-h" className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: 24 }}>Keep reading</h2>
          <div className="post-grid">
            {related.map(r => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="card-link post-card">
                <span className="post-cat">{r.category}</span>
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                <span className="post-foot">{formatDate(r.date)} · {r.minutes} min read</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
