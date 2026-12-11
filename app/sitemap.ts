import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { SITEMAP, SITE_UPDATED } from '@/lib/sitemap-data'

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP.map(([path, priority, changeFrequency, updated]) => ({
    url: path === '/' ? SITE.url : `${SITE.url}${path}`,
    lastModified: new Date(updated ?? SITE_UPDATED),
    changeFrequency,
    priority,
  }))
}
