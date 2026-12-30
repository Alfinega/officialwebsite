/**
 * /llms.txt and /llms-full.txt (https://llmstxt.org) — CHG-2026-12-21-01.
 * A plain-text map of the site for AI assistants and answer engines (GEO).
 * Built from the same data as the pages, so it cannot drift from them.
 */
import { SITE } from '@/lib/site'
import { SERVICES, SERVICE_FAQ } from '@/lib/services'
import { PRICING_FAQ } from '@/lib/pricing-faq'
import { getAllPosts } from '@/lib/blog'

const u = (path: string) => `${SITE.url}${path}`

function header() {
  return `# ${SITE.name}

> ${SITE.name} is a full-service digital agency in ${SITE.locality}, Uganda (${SITE.street}), founded in January 2025 by Mr. Mullo Nashiifu (CEO & Founder). It designs and builds websites and apps, and provides SEO, branding, video and animation, event coverage and live streaming, architectural visualisation, and cybersecurity and data services for businesses, schools and NGOs across Uganda and East Africa. Prices are published in Ugandan shillings (UGX) and every project gets a fixed quote.

- Website: ${SITE.url}
- Phone and WhatsApp: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Address: ${SITE.street}, ${SITE.locality}, Uganda (Google Maps: ${SITE.mapsUrl})
- Hours: ${SITE.hours.label} (East Africa Time)
- Social: ${Object.values(SITE.social).join(', ')}
`
}

export function llmsTxt() {
  const posts = getAllPosts()
  return `${header()}
## Services

${SERVICES.map(s => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.desc} Price: ${s.price}.`).join('\n')}

## Company

- [About](${u('/about')}): who we are and how we work
- [Our story](${u('/about/story')}): history since 2025
- [Team](${u('/about/team')}): leadership
- [Why Alffy](${u('/about/why')}): what makes us different
- [Pricing](${u('/pricing')}): published UGX prices, payment terms and FAQs
- [Portfolio](${u('/portfolio')}): websites we built for clients, plus our own products
- [Contact](${u('/contact')}): phone, WhatsApp, email, map and hours
- [Careers](${u('/careers')}): open roles

## Guides (blog)

${posts.map(p => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.description}`).join('\n')}

## Optional

- [Full text for AI assistants](${u('/llms-full.txt')}): services, prices and answers to common questions in one file
- [Privacy policy](${u('/privacy-policy')})
- [Terms of service](${u('/terms')})
- [Data handling](${u('/data-handling')})
`
}

export function llmsFullTxt() {
  const faqBlock = (title: string, faq: { q: string; a: string }[]) =>
    `### ${title}\n\n${faq.map(f => `**${f.q}**\n${f.a}`).join('\n\n')}\n`
  return `${header()}
## Services and prices

${SERVICES.map(s => `### ${s.title}\n\nURL: ${u(`/services/${s.slug}`)}\nPrice: ${s.price}\n\n${s.desc}\n${SERVICE_FAQ[s.slug] ? '\n' + faqBlock(`Questions about ${s.title}`, SERVICE_FAQ[s.slug]) : ''}`).join('\n')}
## Pricing and payment

${faqBlock('Pricing questions', PRICING_FAQ)}
## How to start a project

Send a message through ${u('/contact')}, WhatsApp ${SITE.phoneDisplay}, or email ${SITE.email}. Alffy replies within one working day with questions or a fixed quote in UGX.
`
}
