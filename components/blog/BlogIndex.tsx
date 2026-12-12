'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { PostMeta } from '@/lib/blog'

const fmt = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Category filter + post grid. The full list is in the server HTML, so it works without JS. */
export default function BlogIndex({ posts, categories }: { posts: PostMeta[]; categories: string[] }) {
  const [cat, setCat] = useState<string>('All')
  const counts = useMemo(() => Object.fromEntries(categories.map(c => [c, posts.filter(p => p.category === c).length])), [posts, categories])
  const shown = cat === 'All' ? posts : posts.filter(p => p.category === cat)
  const used = categories.filter(c => counts[c] > 0)

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter articles by topic">
        {['All', ...used].map(c => (
          <button key={c} type="button" className="filter-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}<span>{c === 'All' ? posts.length : counts[c]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} articles shown</p>
      <div className="post-grid">
        {shown.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card-link post-card">
            <span className="post-cat">{p.category}</span>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <span className="post-foot">{fmt(p.date)} · {p.minutes} min read</span>
          </Link>
        ))}
      </div>
    </>
  )
}
