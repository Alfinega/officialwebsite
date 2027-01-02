import Link from 'next/link'

export default function CTASection() {
  return (
    <section style={{ maxWidth:1440, margin:'0 auto', padding:'40px var(--gutter) 100px' }}>
      <div className="grid-bg" style={{ position:'relative', border:'1px solid #1C1C34', borderRadius:24, padding:'clamp(36px,7vw,72px) clamp(22px,5vw,56px)', background:'#0A0A16', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-80, right:-80, width:320, height:320, borderRadius:'50%', background:'radial-gradient(circle,rgba(44,111,237,0.07) 0%,transparent 70%)', pointerEvents:'none' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:40 }}>
          <div>
            <p style={{ fontFamily:"var(--font-mono), monospace", fontSize:13, color:'#7E7EA2', textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:14 }}>Ready to start?</p>
            {/* "extraordinary." is 10.8em wide and was cut off at 390px and under; 6.9vw keeps it inside the box from 320px — CHG-2027-01-02-01 */}
            <h2 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:800, fontSize:'clamp(1.3rem, 6.9vw, max(2rem, min(4.5vw, 3.8rem)))', lineHeight:0.95, letterSpacing:'-0.025em', color:'#E4E4F0' }}>
              Let&apos;s build something<br /><span style={{ color:'#2C6FED' }}>extraordinary.</span>
            </h2>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
            <Link href="/contact" className="btn-primary" style={{ minHeight:52, padding:"0 32px" }}>Start your project</Link>
            <Link href="/pricing" className="btn-ghost" style={{ minHeight:52, padding:"0 32px" }}>See pricing</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
