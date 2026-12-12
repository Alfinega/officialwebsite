import type { Metadata } from 'next'

/**
 * Single source of truth for business details and page metadata.
 * CHG-2026-12-11-01 — before this file, contact details were repeated in ~20 places
 * and every page inherited the homepage canonical URL.
 *
 * Email: contact@alfinega.com is used by the forms, schema and 12 other places.
 * The footer had alffy@alfinega.com (commit e39b129). Change it here if alffy@ is correct.
 */
export const SITE = {
  name: 'Alffy (Alfinega)',
  shortName: 'Alffy',
  url: 'https://alffy.alfinega.com',
  email: 'contact@alfinega.com',
  careersEmail: 'careers@alfinega.com',
  phoneDisplay: '+256 747 113 059',
  phoneE164: '+256747113059',
  whatsapp: '256747113059',
  locality: 'Makindye, Kampala',
  country: 'UG',
  founded: '2025-01-01',
  ga4: 'G-5EKJN7MWHC',
  ogImage: '/og-image.png',
  social: {
    instagram: 'https://www.instagram.com/alffy.alfinega',
    facebook: 'https://www.facebook.com/alffyalfinega',
    x: 'https://x.com/Alffy_Alfinega',
    linkedin: 'https://www.linkedin.com/company/alfinega',
  },
  whatsappHref(text = "Hello Alffy, I'd like to discuss a project") {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(text)}`
  },
} as const

type PageMetaInput = {
  /** Route path, e.g. "/services/web-design" */
  path: string
  title: string
  description: string
  /** Use the title as-is (no " | Alffy (Alfinega)" suffix) */
  absoluteTitle?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  noindex?: boolean
}

/** Per-page metadata with its own canonical, Open Graph and Twitter tags. */
export function pageMeta({ path, title, description, absoluteTitle, type = 'website', publishedTime, noindex }: PageMetaInput): Metadata {
  const url = path === '/' ? SITE.url : `${SITE.url}${path}`
  const ogTitle = absoluteTitle ? title : `${title} | ${SITE.name}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: SITE.name,
      locale: 'en_UG',
      type,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', site: '@Alffy_Alfinega', title: ogTitle, description, images: [SITE.ogImage] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
