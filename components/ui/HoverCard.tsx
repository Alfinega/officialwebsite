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
