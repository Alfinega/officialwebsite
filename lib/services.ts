/**
 * Service catalogue — one source for the /services hub, the ProfessionalService
 * offer catalogue, /llms.txt and the per-service FAQ + schema. CHG-2026-12-21-01.
 * Prices and promises here must match what each service page says.
 */
import type { QA } from '@/lib/schema'

export type ServiceInfo = {
  n: string
  slug: string
  title: string
  icon: string
  price: string
  desc: string
  serviceType: string
  lowPrice?: number
  priceUnit?: string
}

export const SERVICES: ServiceInfo[] = [
  { n:'01', slug:'web-design', title:'Web Design & Development', icon:'🌐', price:'From UGX 1,000,000', serviceType:'Website design and development', lowPrice:1000000,
    desc:'Fast, modern Next.js websites. Mobile-first, SEO-ready, and built to last. From 5-page business sites to complex multi-page platforms.' },
  { n:'02', slug:'app-design', title:'Web, Mobile & Desktop App Design', icon:'📱', price:'Custom quote', serviceType:'App design (UX/UI)',
    desc:'UX and UI design for web apps, Android and iOS apps, and desktop software. Research, clickable prototypes, user testing and developer-ready design systems.' },
  { n:'03', slug:'seo-marketing', title:'SEO & Digital Marketing', icon:'📈', price:'From UGX 450,000/mo', serviceType:'Search engine optimisation and digital marketing', lowPrice:450000, priceUnit:'MONTH',
    desc:'Keyword research, on-page optimisation, technical SEO, and link building. Monthly ranking reports in plain language.' },
  { n:'04', slug:'branding-design', title:'Branding & Graphic Design', icon:'🎨', price:'From UGX 600,000', serviceType:'Brand identity and graphic design', lowPrice:600000,
    desc:'Logo design, brand guidelines, typography systems, and visual identity. Everything a business needs to look professional and consistent.' },
  { n:'05', slug:'media-production', title:'Video, Animation & Image Editing', icon:'🎬', price:'Custom', serviceType:'Video editing, animation and image editing',
    desc:'Video editing, 2D and 3D animation, motion graphics, and image editing. Media that tells your story across every platform.' },
  { n:'06', slug:'event-coverage-streaming', title:'Event Coverage & Live Streaming', icon:'📸', price:'Quote per event', serviceType:'Event photography, videography and live streaming',
    desc:'Photo and video crews for weddings, conferences, graduations, church services and launches, with live streaming to YouTube, Facebook or a private link.' },
  { n:'07', slug:'architectural-visualisation', title:'Architectural Visualisation', icon:'🏗️', price:'Custom', serviceType:'Architectural visualisation and 3D rendering',
    desc:'Photorealistic 3D renders and walkthroughs of architectural designs. Used by developers, architects, and real estate businesses to pre-sell and present.' },
  { n:'08', slug:'cybersecurity-data', title:'Cybersecurity & Data Services', icon:'🔒', price:'Custom', serviceType:'Website security audits and data digitisation',
    desc:'Security audits, vulnerability assessments, mass data entry, and digital data management. Keeping your business and its data safe.' },
]

export const service = (slug: string) => {
  const s = SERVICES.find(x => x.slug === slug)
  if (!s) throw new Error(`Unknown service ${slug}`)
  return s
}

/** Props for <ServiceFAQ service={…}> built from the catalogue. */
export const serviceSchema = (slug: string, description: string) => {
  const s = service(slug)
  return { name: s.title, serviceType: s.serviceType, path: `/services/${s.slug}`, description, lowPrice: s.lowPrice, priceUnit: s.priceUnit }
}

// ─── FAQs for the service pages that had none (app-design and event-coverage keep their own) ──
export const SERVICE_FAQ: Record<string, QA[]> = {
  'web-design': [
    { q: 'How much does a website cost in Uganda with Alffy?', a: 'A 5-page Starter website costs UGX 1,000,000 – 1,125,000 and a 15-page Growth website with a blog costs UGX 2,000,000 – 2,500,000. Larger sites, e-commerce and custom features get a fixed custom quote. All prices are one-time.' },
    { q: 'How long does it take to build a website?', a: 'A Starter website is delivered in 7 days and a Growth website in 14 days, as listed in each package. Enterprise timelines are agreed in the quote.' },
    { q: 'Are hosting and the domain name included?', a: 'Setup is included. Ongoing hosting (about UGX 150,000 a year) and the domain (about UGX 50,000 a year) are billed separately and registered in your name, so you own them.' },
    { q: 'Why do you build on Next.js instead of WordPress?', a: 'Next.js sites load faster, have fewer security updates to manage and score better on Core Web Vitals, which helps Google rankings.' },
    { q: 'Can I pay in instalments?', a: 'Yes. Projects over UGX 1,000,000 can be paid 50% as a deposit and 50% on completion. Larger projects can have a custom schedule.' },
    { q: 'Will my website rank on Google?', a: 'Every site ships with on-page SEO: titles, descriptions, schema markup, a sitemap and fast load times. Ranking for competitive searches also needs content and links over time, which our SEO plans cover.' },
  ],
  'seo-marketing': [
    { q: 'How much does SEO cost in Uganda?', a: 'Our plans are Local SEO at UGX 450,000 a month, Growth SEO at UGX 900,000 a month and Authority SEO at UGX 1,800,000 a month, billed monthly.' },
    { q: 'How long does SEO take to show results?', a: 'SEO plans have a 3-month minimum because rankings take time to move. Local searches and Google Business Profile results usually respond first; competitive national keywords take longer.' },
    { q: 'What is local SEO?', a: 'Local SEO helps you appear when people nearby search for what you sell, for example "web design Kampala". It covers your Google Business Profile, reviews, local keywords and consistent business details across the web.' },
    { q: 'Do you guarantee first place on Google?', a: 'No honest agency can guarantee a position, because Google decides rankings. We commit to the work, track your target keywords and report progress in plain language.' },
    { q: 'What reports will I receive?', a: 'Monthly ranking reports on Local SEO, bi-weekly on Growth SEO and weekly on Authority SEO, covering keyword positions, traffic and what we did.' },
    { q: 'Do you also help with AI search like ChatGPT and Google AI Overviews?', a: 'Yes. We structure your site with schema markup, clear question-and-answer content and consistent business listings so AI assistants can understand and cite your business.' },
  ],
  'branding-design': [
    { q: 'How much does a logo and brand identity cost?', a: 'Branding projects start from UGX 600,000. We send a fixed quote within one working day once we know what you need, from a logo alone to full brand guidelines.' },
    { q: 'What do I receive at the end of a branding project?', a: 'Depending on scope: logo files, colour palette, typography system, brand guidelines, social media kit, stationery and presentation templates, in print and screen formats.' },
    { q: 'Do I own the logo and design files?', a: 'Yes. Once the project is paid in full, the logo, source files and brand assets are yours.' },
    { q: 'Can you refresh an existing brand instead of starting over?', a: 'Yes. We can modernise an existing logo and build consistent guidelines around it so customers still recognise you.' },
  ],
  'media-production': [
    { q: 'What kind of video and animation work do you do?', a: 'Video editing and post-production, 2D explainer animation, 3D product and architectural animation, motion graphics for social media, image retouching and thumbnail or banner design.' },
    { q: 'How much does a video or animation cost?', a: 'It depends on length, style and turnaround. Tell us about the project and we send a fixed quote in UGX within one working day.' },
    { q: 'Can you make videos sized for TikTok, Instagram and YouTube?', a: 'Yes. Tell us where the video will be posted and we deliver it in the right shape for each platform: vertical, square or widescreen.' },
    { q: 'Do you also film, or only edit?', a: 'We edit footage you supply and can also film events and businesses through our event coverage service.' },
  ],
  'architectural-visualisation': [
    { q: 'What is architectural visualisation?', a: 'Photorealistic 3D images and animations of a building or interior before it is built, used to win approval, pre-sell units and present designs to clients and investors.' },
    { q: 'What do you need from us to start?', a: 'Whatever drawings you have, such as CAD files, PDF plans or sketches, plus notes on materials and finishes. We confirm what is missing before giving a quote.' },
    { q: 'How much does a 3D render cost?', a: 'Pricing depends on the number of views, interior or exterior, and whether you need a walkthrough animation. We send a fixed quote within one working day.' },
    { q: 'Who uses architectural renders in Uganda?', a: 'Property developers, architects, real estate agents and contractors who need marketing visuals, presentation decks or before-and-after renovation images.' },
  ],
  'cybersecurity-data': [
    { q: 'What does a website security audit include?', a: 'We scan your site for known vulnerabilities, check it against the OWASP Top 10, review SSL and security headers, and deliver a written report with prioritised fixes in plain language.' },
    { q: 'Do you do penetration testing or ISO 27001 audits?', a: 'No. We do not offer enterprise penetration testing, red team work, SOC2, ISO 27001 or PCI-DSS certification audits, network or physical security assessment, or 24/7 managed security monitoring.' },
    { q: 'How is data entry and digitisation priced?', a: 'Per record, not by the hour, so you know the total before we start. We convert paper records, scans and old spreadsheets into clean, structured data.' },
    { q: 'Can you train our staff to spot phishing?', a: 'Yes. A practical 1–2 hour phishing awareness session, delivered remotely or in person in Kampala.' },
  ],
}
