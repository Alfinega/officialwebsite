import type { Metadata } from 'next'
import { pageMeta } from '@/lib/site'
import HeroSection         from '@/components/sections/HeroSection'
import MarqueeTicker       from '@/components/sections/MarqueeTicker'
import ServicesSection     from '@/components/sections/ServicesSection'
import PortfolioPreview    from '@/components/sections/PortfolioPreview'
import LeadCaptureSection  from '@/components/sections/LeadCaptureSection'
import WhySection          from '@/components/sections/WhySection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ProcessSection      from '@/components/sections/ProcessSection'
import CTASection          from '@/components/sections/CTASection'

export const metadata: Metadata = pageMeta({
  path: '/',
  title: 'Alffy (Alfinega) — Web Design, SEO & Digital Agency | Kampala, Uganda',
  description: 'Full-service digital agency in Kampala, Uganda — web design, SEO, branding, animation, and digital marketing for businesses across East Africa.',
  absoluteTitle: true,
})

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeTicker />
      <ServicesSection />
      <PortfolioPreview />
      <LeadCaptureSection />
      <WhySection />
      <TestimonialsSection />
      <ProcessSection />
      <CTASection />
    </>
  )
}
