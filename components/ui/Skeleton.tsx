/**
 * Skeleton screens — CHG-2026-12-21-02.
 * Shown by the loading.tsx files under app/ while the next page streams in. Shapes mirror the real
 * layouts (PageHero, card grids, service rows, articles) so nothing jumps when content arrives.
 */
import type { CSSProperties } from 'react'

export function Bone({ w = '100%', h = 14, r = 8, style }: { w?: number | string; h?: number | string; r?: number; style?: CSSProperties }) {
  return <span className="skel" style={{ width: w, height: h, borderRadius: r, ...style }} />
}

export function SkeletonHero({ height = '52vh' }: { height?: string }) {
  return (
    <div className="skel-hero" style={{ minHeight: `max(360px, min(${height}, 560px))` }}>
      <div className="container" style={{ display: 'grid', gap: 18, maxWidth: 1100 }}>
        <Bone w={120} h={22} r={100} />
        <Bone w="min(620px, 92%)" h="clamp(34px, 6vw, 60px)" r={12} />
        <Bone w="min(440px, 70%)" h="clamp(34px, 6vw, 60px)" r={12} />
        <Bone w="min(520px, 88%)" h={16} />
        <Bone w="min(380px, 64%)" h={16} />
      </div>
    </div>
  )
}

export function SkeletonCards({ count = 6, media = true }: { count?: number; media?: boolean }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))', gap: 16 }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skel-card">
          {media && <Bone h={170} r={10} />}
          <Bone w={90} h={18} r={100} />
          <Bone w="85%" h={20} />
          <Bone h={12} />
          <Bone w="70%" h={12} />
        </div>
      ))}
    </div>
  )
}

export function SkeletonRows({ count = 6 }: { count?: number }) {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="skel-card skel-row">
          <Bone w={44} h={44} r={12} />
          <div style={{ display: 'grid', gap: 10, flex: 1 }}>
            <Bone w="min(320px, 70%)" h={18} />
            <Bone w="90%" h={12} />
          </div>
          <Bone w={130} h={16} style={{ flexShrink: 0 }} />
        </div>
      ))}
    </div>
  )
}

export function SkeletonArticle() {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gap: 14 }}>
      <Bone w={160} h={12} />
      <Bone w="95%" h={22} />
      <Bone w="60%" h={14} style={{ marginBottom: 18 }} />
      {[100, 96, 99, 88, 0, 94, 100, 72, 0, 98, 91, 64].map((w, i) =>
        w === 0 ? <Bone key={i} w="45%" h={24} style={{ marginTop: 18 }} /> : <Bone key={i} w={`${w}%`} h={14} />)}
    </div>
  )
}

export function SkeletonPage({ children, heroHeight }: { children: React.ReactNode; heroHeight?: string }) {
  return (
    <div className="skel-page" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading…</span>
      <SkeletonHero height={heroHeight} />
      <div className="container" style={{ maxWidth: 1100, paddingTop: 56, paddingBottom: 80 }}>{children}</div>
    </div>
  )
}
