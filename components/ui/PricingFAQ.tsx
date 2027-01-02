'use client'

import { useState } from 'react'

import { PRICING_FAQ as FAQS } from '@/lib/pricing-faq'

export default function PricingFAQ() {
  const [open, setOpen] = useState<number|null>(0)
  return (
    <div>
      <h2 style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:700, fontSize:28, color:'#fff', marginBottom:24 }}>FAQs</h2>
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        {FAQS.map((f, i) => (
          <div key={i} style={{ border:`1px solid ${open===i ? 'rgba(44,111,237,0.3)' : '#1C1C34'}`, borderRadius:12, overflow:'hidden', transition:'border-color 0.3s' }}>
            <button type="button" aria-expanded={open===i} onClick={() => setOpen(open===i ? null : i)} style={{
              width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center',
              padding:'16px 20px', background:'transparent', border:'none', cursor:'pointer', textAlign:'left',
            }}>
              <span style={{ fontFamily:"var(--font-syne), sans-serif", fontWeight:600, fontSize:16, lineHeight:1.4, color: open===i ? 'var(--blue-bright)' : '#E4E4F0' }}>{f.q}</span>
              <span style={{ color: open===i ? 'var(--blue-bright)' : '#8A8AAA', fontSize:18, transform: open===i ? 'rotate(45deg)' : 'none', transition:'transform 0.2s', marginLeft:16, flexShrink:0 }}>+</span>
            </button>
            <div style={{ maxHeight: open===i ? 640 : 0, overflow:'hidden', transition:'max-height 0.3s ease' }}>
              <p style={{ padding:'0 20px 16px', fontFamily:"var(--font-outfit), sans-serif", fontSize:16, color:'#9A9ABB', lineHeight:1.7 }}>{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
