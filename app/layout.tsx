import type { Metadata, Viewport } from 'next'
import { Syne, Outfit, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar         from '@/components/nav/Navbar'
import Footer         from '@/components/layout/Footer'
import LenisProvider  from '@/components/layout/LenisProvider'
import CookieBanner   from '@/components/ui/CookieBanner'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Analytics      from '@/components/ui/AnalyticsEvents'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { SITE } from '@/lib/site'

// Self-hosted via next/font. Components must reference these through the CSS
// variables (var(--font-syne) etc.), never by literal family name.
const syne = Syne({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-syne', display: 'swap' })
const outfit = Outfit({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-outfit', display: 'swap' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap', preload: false })

export const viewport: Viewport = {
  themeColor: '#04040C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

// Site-wide defaults only. Canonical, og:url and og:title are set per page by
// pageMeta() in lib/site.ts — never set them here, or every page inherits the
// homepage's values (the bug fixed in CHG-2026-12-11-01).
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:  'Alffy (Alfinega) — Web Design, SEO & Digital Agency | Kampala, Uganda',
    template: `%s | ${SITE.name}`,
  },
  description: 'Alffy (Alfinega) is a digital agency in Kampala, Uganda — web design, SEO, branding, animation, and digital marketing across East Africa.',
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.json',
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  formatDetection: { telephone: true, email: true, address: false },
}

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
      alternateName: ['Alffy', 'Alfinega'],
      url: SITE.url,
      telephone: SITE.phoneE164,
      email: SITE.email,
      foundingDate: SITE.founded,
      address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: 'Kampala', addressRegion: 'Makindye', addressCountry: SITE.country },
      geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
      hasMap: SITE.mapsUrl,
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: SITE.hours.open, closes: SITE.hours.close }],
      areaServed: [{ '@type': 'Country', name: 'Uganda' }, { '@type': 'Place', name: 'East Africa' }],
      logo: `${SITE.url}/logo.png`,
      image: `${SITE.url}${SITE.ogImage}`,
      priceRange: 'UGX 450,000 – 3,200,000+',
      currenciesAccepted: 'UGX',
      knowsAbout: ['Web design', 'App design', 'UX design', 'UI design', 'Search engine optimisation', 'Branding', 'Digital marketing', 'Video production', 'Event photography', 'Live streaming'],
      sameAs: Object.values(SITE.social),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: 'en-UG',
      publisher: { '@id': `${SITE.url}/#business` },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-UG" data-theme="dark" className={`${syne.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        {/* GA4 Consent Mode — analytics denied until the visitor accepts in CookieBanner */}
        <Script id="ga-consent-default" strategy="beforeInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        `}</Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`} strategy="lazyOnload" />
        <Script id="ga-init" strategy="lazyOnload">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('js',new Date());
          gtag('config','${SITE.ga4}');
        `}</Script>

        <a href="#main" className="skip-link">Skip to content</a>
        <LenisProvider>
          <Navbar />
          <main id="main" tabIndex={-1} style={{ outline: 'none' }}>{children}</main>
          <Footer />
        </LenisProvider>
        <CookieBanner />
        <WhatsAppButton />
        <Analytics />
        <VercelAnalytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
