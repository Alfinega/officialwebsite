import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { SITEMAP, SITE_UPDATED } from '@/lib/sitemap-data'
import { getAllPosts } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = SITEMAP.map(([path, priority, changeFrequency, updated]) => ({
    url: path === '/' ? SITE.url : `${SITE.url}${path}`,
    lastModified: new Date(updated ?? SITE_UPDATED),
    changeFrequency,
    priority,
  }))
  const posts = getAllPosts().map(p => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))
  return [...pages, ...posts]
}
