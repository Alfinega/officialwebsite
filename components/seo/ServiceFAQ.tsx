import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbLd, faqLd, serviceLd, type QA } from '@/lib/schema'

/**
 * Visible "Questions clients ask" section + Service, FAQPage and BreadcrumbList JSON-LD.
 * The answers are on the page as text, which is what Google's FAQ rules and AI answer
 * engines need — structured data alone is not enough. CHG-2026-12-21-01.
 */
export default function ServiceFAQ({ service, faq }: {
  service: { name: string; serviceType: string; path: string; description: string; lowPrice?: number; priceUnit?: string }
  faq: readonly QA[]
}) {
  return (
    <section style={{ marginBottom: 56 }} aria-labelledby="faq">
      <JsonLd data={[serviceLd(service), faqLd(faq), breadcrumbLd([['Services', '/services'], [service.name, service.path]])]} />
      <h2 id="faq" style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 22, color: 'var(--text)', marginBottom: 20 }}>Questions clients ask</h2>
      <div style={{ display: 'grid', gap: 10 }}>
        {faq.map(f => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
