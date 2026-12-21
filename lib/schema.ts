/**
 * Structured-data helpers (schema.org JSON-LD) — CHG-2026-12-21-01.
 * One place for breadcrumbs, services and FAQs so every page describes itself the same
 * way to Google (rich results), Bing and AI answer engines (AEO/GEO).
 */
import { SITE } from '@/lib/site'

export type Crumb = [name: string, path: string]
export type QA = { q: string; a: string }

const abs = (path: string) => (path === '/' ? SITE.url : `${SITE.url}${path}`)

/** BreadcrumbList. Home is added automatically. */
export function breadcrumbLd(trail: Crumb[]) {
  const items: Crumb[] = [['Home', '/'], ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
  }
}

export function faqLd(faq: readonly QA[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function serviceLd(s: { name: string; serviceType: string; path: string; description: string; lowPrice?: number; priceUnit?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(s.path)}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: abs(s.path),
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: [{ '@type': 'Country', name: 'Uganda' }, { '@type': 'Place', name: 'East Africa' }],
    ...(s.lowPrice
      ? { offers: { '@type': 'Offer', priceCurrency: 'UGX', price: s.lowPrice, ...(s.priceUnit ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: s.lowPrice, priceCurrency: 'UGX', unitText: s.priceUnit } } : {}) } }
      : {}),
  }
}

/** Generic page node (AboutPage, ContactPage, CollectionPage …) linked to the site graph. */
export function webPageLd(type: string, path: string, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: 'en-UG',
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#business` },
  }
}
