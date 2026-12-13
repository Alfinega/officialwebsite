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
  // CHG-2026-12-13-03 — from the Google Business Profile "Alffy (Alfinega)" (Google Maps, checked 2026-12-13)
  street: 'Barracks Drive',
  geo: { lat: 0.2870913, lng: 32.5775217 },
  mapsUrl: 'https://maps.google.com/maps?cid=1573173094512985203',
  // CHG-2026-12-13-04 — official Google Maps embed for the business profile, supplied by the CEO
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3989.768234266388!2d32.5775217!3d0.2870913!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b88296941cd0bb3%3A0x15d508982ca60473!2sAlffy%20(Alfinega)!5e0!3m2!1sen!2sug!4v1797141662585!5m2!1sen!2sug',
  hours: { days: 'Mon–Fri', open: '08:00', close: '18:00', label: 'Mon–Fri, 8 am – 6 pm' },
  country: 'UG',
  founded: '2025-01-01',
  ga4: 'G-5EKJN7MWHC',
  ogImage: '/og-image.png',
  social: {
    instagram: 'https://www.instagram.com/alffy.alfinega',
    facebook: 'https://www.facebook.com/alffyalfinega',
    x: 'https://x.com/Alffy_Alfinega',
    linkedin: 'https://www.linkedin.com/company/alfinega',
    // CHG-2026-12-13-03 — handle @alffy.alfinega confirmed from TikTok's own account emails
    tiktok: 'https://www.tiktok.com/@alffy.alfinega',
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
