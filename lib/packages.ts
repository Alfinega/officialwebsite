/**
 * Price list — one source for the cards on /pricing and for the contact form, which fills
 * itself in when it is opened from a card (/contact?package=<slug>). CHG-2027-01-02-01
 * Prices and features are the ones published before; change them here only.
 */
export type Package = {
  /** Used in /contact?package=<slug>; keep it stable once it is live */
  slug: string
  tier: string
  /** Digits as printed after "UGX", or "Custom" */
  price: string
  features: string[]
  /** Button label: says what the button does */
  cta: string
  /** Name in the enquiry, where the tier alone would be unclear */
  name: string
  /** Exact option of the contact form's "Service" list */
  service: string
  /** Exact option of the contact form's "Budget" list; left out for monthly prices */
  budget?: string
  featured?: boolean
}

const WEB = 'Website design & development'
const SEO = 'SEO & digital marketing'
const BRAND = 'Branding & graphic design'

export const WEB_PACKAGES: Package[] = [
  { slug: 'web-starter', tier: 'Starter', name: 'Starter website', price: '1,000,000 – 1,125,000', cta: 'Choose Starter', service: WEB, budget: 'UGX 1,000,000 – 2,500,000',
    features: ['5-page website', 'Mobile responsive', 'Basic SEO setup', 'Contact form', '1 revision round', 'Delivered in 7 days'] },
  { slug: 'web-growth', tier: 'Growth', name: 'Growth website', price: '2,000,000 – 2,500,000', cta: 'Choose Growth', service: WEB, budget: 'UGX 1,000,000 – 2,500,000', featured: true,
    features: ['15-page website', 'Advanced SEO setup', 'Blog system', 'Analytics integration', '2 revision rounds', 'Priority support', 'Delivered in 14 days'] },
  { slug: 'web-enterprise', tier: 'Enterprise', name: 'Enterprise website', price: 'Custom', cta: 'Ask for a quote', service: WEB, budget: "Not sure — let's discuss",
    features: ['Unlimited pages', 'Custom functionality', 'E-commerce capable', 'Full SEO strategy', 'Dedicated project manager', 'Unlimited revisions', 'Priority delivery'] },
]

export const SEO_PACKAGES: Package[] = [
  { slug: 'seo-local', tier: 'Local SEO', name: 'Local SEO', price: '450,000', cta: 'Choose Local SEO', service: SEO,
    features: ['Google Business optimisation', '5 target keywords', 'Monthly ranking report', 'On-page optimisation'] },
  { slug: 'seo-growth', tier: 'Growth SEO', name: 'Growth SEO', price: '900,000', cta: 'Choose Growth SEO', service: SEO,
    features: ['15 target keywords', 'Content strategy', 'Technical SEO audit', 'Link building', 'Bi-weekly reports'] },
  { slug: 'seo-authority', tier: 'Authority SEO', name: 'Authority SEO', price: '1,800,000', cta: 'Choose Authority SEO', service: SEO,
    features: ['Unlimited keywords', 'Full content production', 'Advanced link building', 'Competitor monitoring', 'Weekly reports'] },
]

export const BRAND_PACKAGES: Package[] = [
  { slug: 'brand-starter', tier: 'Brand Starter', name: 'Brand Starter', price: '600,000', cta: 'Choose Brand Starter', service: BRAND, budget: 'Under UGX 1,000,000',
    features: ['Logo design (3 concepts)', 'Brand colour palette', 'Typography system', 'PNG/SVG files'] },
  { slug: 'brand-full', tier: 'Full Brand', name: 'Full Brand', price: '1,400,000', cta: 'Choose Full Brand', service: BRAND, budget: 'UGX 1,000,000 – 2,500,000',
    features: ['Everything in Starter', 'Brand guidelines PDF', 'Social media kit', 'Business card design', 'Email signature'] },
  { slug: 'brand-web', tier: 'Brand + Web', name: 'Brand + Web', price: '3,200,000', cta: 'Choose Brand + Web', service: BRAND, budget: 'UGX 2,500,000 – 5,000,000',
    features: ['Full Brand package', '10-page website', 'Brand applied throughout', 'SEO setup', 'Best value bundle'] },
]

const ALL = [...WEB_PACKAGES, ...SEO_PACKAGES, ...BRAND_PACKAGES]

export const packageHref = (p: Package) => `/contact?package=${p.slug}`
export const findPackage = (slug: string | null) => ALL.find(p => p.slug === slug)

/** First line of the enquiry. The visitor can change it before sending. */
export const packageMessage = (p: Package) =>
  p.price === 'Custom'
    ? `I'd like a quote for the ${p.name} package.\n\n`
    : `I'd like the ${p.name} package (UGX ${p.price}${p.service === SEO ? ' per month' : ''}).\n\n`
