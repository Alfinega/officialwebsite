/**
 * Card links used on hub pages. Server components: hover states are CSS
 * (globals.css → .card-link), so no JavaScript ships for them.
 * HoverServiceRow reflows into two rows under 640px (it overflowed 360px phones).
 */
import Link from 'next/link'

export function HoverCard({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <Link href={href} className="card-link" style={{ padding: '24px 24px 28px', display: 'block' }}>
      <p style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--text)', marginBottom: 8 }}>{title}</p>
      <p style={{ fontSize: 14.5, color: 'var(--text-faint)', lineHeight: 1.6 }}>{desc}</p>
    </Link>
  )
}

export function HoverServiceRow({ href, n, title, desc, price }: { href: string; n: string; title: string; desc: string; price: string; icon: string }) {
  return (
    <Link href={href} className="card-link svc-row">
      <span className="svc-n">{n}</span>
      <div className="svc-body">
        <h2 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 'clamp(1.05rem,2vw,1.3rem)', color: 'var(--text)', marginBottom: 6 }}>{title}</h2>
        <p style={{ fontSize: 14.5, color: 'var(--text-faint)', lineHeight: 1.65, maxWidth: 560 }}>{desc}</p>
      </div>
      <div className="svc-price">
        <p style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 14, color: 'var(--blue-bright)', whiteSpace: 'nowrap' }}>{price}</p>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13L13 3M13 3H6M13 3V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </Link>
  )
}

export function HoverBlogCard({ href, tag, tagColor, tagBorder, readtime, title, desc, date }: {
  href: string; tag: string; tagColor: string; tagBorder: string; readtime: string; title: string; desc: string; date: string
}) {
  return (
    <Link href={href} className="card-link" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '24px 24px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 10.5, padding: '3px 10px', borderRadius: 100, border: `1px solid ${tagBorder}`, color: tagColor }}>{tag}</span>
          <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 11, color: 'var(--text-dimmer)' }}>{readtime} read</span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--text)', lineHeight: 1.3, marginBottom: 10 }}>{title}</h2>
        <p style={{ fontSize: 14.5, color: 'var(--text-faint)', lineHeight: 1.7 }}>{desc}</p>
      </div>
      <div style={{ marginTop: 'auto', padding: '14px 24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 11, color: 'var(--text-dimmer)' }}>{date}</span>
        <span aria-hidden="true" style={{ color: 'var(--blue-bright)', fontSize: 15 }}>→</span>
      </div>
    </Link>
  )
}
