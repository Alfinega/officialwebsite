/**
 * Portfolio data — one list used by the homepage preview, /portfolio and /portfolio/web-design.
 *
 * To show a real screenshot on a card, save a 1600×1000 WebP or JPG to
 * public/work/<slug>.webp and set `image: '/work/<slug>.webp'`. Until then the card
 * draws a browser-frame preview from the project's name and accent colour.
 *
 * `url` points at the address the site is live on today. When a client's own domain
 * goes live, change it here; every card and link updates.
 */
export type Project = {
  slug: string
  name: string
  url: string
  sector: 'Education' | 'NGO' | 'Consulting' | 'Agency'
  location: string
  desc: string
  accent: string
  image?: string
  featured?: boolean
  tags: string[]
}

export const PROJECTS: Project[] = [
  { slug: 'makindye-junior-academy', name: 'Makindye Junior Academy', url: 'https://makindyeja.dev.alfinega.com', sector: 'Education', location: 'Makindye, Kampala', accent: '#2C6FED', featured: true,
    tags: ['School website', 'Admissions'], desc: 'Mobile-first school website with a prospectus, admissions section, gallery and contact system.' },
  { slug: 'stand-up-africa-services', name: 'Stand-Up Africa Services', url: 'https://suas.dev.alfinega.com', sector: 'NGO', location: 'Kampala, Uganda', accent: '#D4A843', featured: true,
    tags: ['NGO', 'English / French'], desc: 'Bilingual English and French website for an African NGO working on community development and sustainable agriculture.' },
  { slug: 'e2e-hub-africa', name: 'E2E Hub Africa', url: 'https://e2ehub.dev.alfinega.com', sector: 'Consulting', location: 'Kampala, Uganda', accent: '#22B8A6', featured: true,
    tags: ['Corporate', 'Lead generation'], desc: 'Consulting firm website with service pages, team profiles and an enquiry funnel.' },
  { slug: 'makindye-secondary-school', name: 'Makindye Secondary School', url: 'https://makindyess.dev.alfinega.com', sector: 'Education', location: 'Makindye, Kampala', accent: '#4C86F2',
    tags: ['School website', 'News'], desc: 'Secondary school website with academic programmes, staff directory, news and an online enquiry form.' },
  { slug: 'kennedy-secondary-school', name: 'Kennedy Secondary School', url: 'https://kennedyss.dev.alfinega.com', sector: 'Education', location: 'Kampala, Uganda', accent: '#8B7CF6',
    tags: ['School website', 'Calendar'], desc: 'SDA secondary school website with an academic calendar, parents section and event announcements.' },
  { slug: 'light-high-school', name: 'Light High School', url: 'https://lighths.dev.alfinega.com', sector: 'Education', location: 'Uganda', accent: '#F59E0B',
    tags: ['School website', 'Local SEO'], desc: 'Secondary school website built to be found in local Google searches.' },
  { slug: 'nagaba-association', name: 'NAGABA Association', url: 'https://nagaba.proj.alfinega.com', sector: 'NGO', location: 'Uganda', accent: '#E11D74',
    tags: ['NGO', 'Donations'], desc: 'Website for a women, youth and needy association with a clear mission and donation call to action.' },
]

export const CLIENT_COUNT = PROJECTS.length

export const hostOf = (url: string) => { try { return new URL(url).host } catch { return url } }
