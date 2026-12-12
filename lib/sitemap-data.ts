import type { MetadataRoute } from 'next'

/**
 * lastModified is a real date per page (not build time), so search engines can trust it.
 * Update SITE_UPDATED when page content changes; blog posts use their publish dates.
 * /portfolio/branding and /portfolio/video are noindex and left out until they have work.
 */
export const SITE_UPDATED = '2026-12-11'
const LEGAL_UPDATED = '2026-07-04'

type Entry = [path: string, priority: number, freq: MetadataRoute.Sitemap[number]['changeFrequency'], updated?: string]

export const SITEMAP: Entry[] = [
  ['/', 1.0, 'weekly'],
  ['/services', 0.9, 'monthly'], ['/contact', 0.9, 'yearly'], ['/pricing', 0.8, 'monthly'],
  ['/portfolio', 0.8, 'monthly'], ['/portfolio/web-design', 0.6, 'monthly'],
  ['/about', 0.7, 'yearly'], ['/about/story', 0.5, 'yearly'], ['/about/team', 0.6, 'yearly'], ['/about/why', 0.5, 'yearly'],
  ['/blog', 0.8, 'weekly'], ['/careers', 0.5, 'monthly'],
  ['/services/web-design', 0.8, 'monthly'], ['/services/app-design', 0.8, 'monthly'], ['/services/seo-marketing', 0.8, 'monthly'], ['/services/branding-design', 0.7, 'monthly'],
  ['/services/media-production', 0.6, 'monthly'], ['/services/architectural-visualisation', 0.6, 'monthly'], ['/services/cybersecurity-data', 0.6, 'monthly'],
  ['/blog/why-your-ugandan-business-needs-a-website', 0.6, 'yearly', '2026-06-15'],
  ['/blog/local-seo-kampala', 0.6, 'yearly', '2026-06-18'],
  ['/blog/branding-kampala-startup', 0.6, 'yearly', '2026-06-20'],
  ['/blog/meta-ads-east-africa-2026', 0.6, 'yearly', '2026-06-22'],
  ['/blog/nextjs-vs-wordpress-africa', 0.6, 'yearly', '2026-06-25'],
  ['/blog/core-web-vitals-guide', 0.6, 'yearly', '2026-06-28'],
  ['/privacy-policy', 0.2, 'yearly', LEGAL_UPDATED], ['/terms', 0.2, 'yearly', LEGAL_UPDATED], ['/data-handling', 0.2, 'yearly', LEGAL_UPDATED],
]

