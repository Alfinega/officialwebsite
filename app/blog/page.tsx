import type { Metadata } from 'next'
import { breadcrumbLd } from '@/lib/schema'
import Link from 'next/link'
import { pageMeta, SITE } from '@/lib/site'
import NewsletterForm from '@/components/ui/NewsletterForm'
import PageHero from '@/components/sections/PageHero'
import BlogIndex from '@/components/blog/BlogIndex'
import { getAllPosts, formatDate, CATEGORIES } from '@/lib/blog'

export const metadata: Metadata = pageMeta({
  path: '/blog',
  title: 'Blog — Web, App, SEO and Branding Guides for Uganda',
  description: 'Practical guides on websites, app design, SEO, branding, security and digital marketing for businesses, schools and NGOs in Uganda and East Africa.',
})

export default function BlogPage() {
  const posts = getAllPosts()
  const featured = posts.find(p => p.featured) ?? posts[0]
  const rest = posts.filter(p => p.slug !== featured?.slug)
  const ld = {
    '@context': 'https://schema.org', '@type': 'Blog', name: 'Alffy (Alfinega) Blog', url: `${SITE.url}/blog`,
    publisher: { '@id': `${SITE.url}/#business` },
    blogPost: posts.slice(0, 20).map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([ld, breadcrumbLd([['Blog', '/blog']])]) }} />
      <PageHero
        eyebrow={`Blog · ${posts.length} guides`}
        title={<>Plain-language guides.<br /><span style={{ color: '#2C6FED' }}>Written for Uganda.</span></>}
        subtitle="Websites, apps, Google rankings, branding and security — explained for business owners, school leaders and NGO teams, with the local details that generic advice misses."
        variant="blog-hub"
      />

      <div className="container" style={{ maxWidth: 1200, paddingTop: 48, paddingBottom: 96 }}>
        {featured && (
          <Link href={`/blog/${featured.slug}`} className="card-link featured-post">
            <div>
              <span className="post-cat">Featured · {featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <span className="post-foot">{formatDate(featured.date)} · {featured.minutes} min read</span>
            </div>
            <span className="featured-arrow" aria-hidden="true">→</span>
          </Link>
        )}

        <BlogIndex posts={rest} categories={[...CATEGORIES]} />

        <section className="newsletter-band" aria-labelledby="nl-h">
          <div>
            <h2 id="nl-h">New guides, once a month.</h2>
            <p>One email with the latest articles. No spam, unsubscribe any time.</p>
          </div>
          <div style={{ width: '100%', maxWidth: 380 }}><NewsletterForm /></div>
        </section>
      </div>
    </div>
  )
}
