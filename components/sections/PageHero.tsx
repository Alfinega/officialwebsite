// PageHero — shared 3D header component for all non-home pages.
// Height is capped via min(Xvh, Ypx) so the Engine canvas height chain stays
// valid (always a concrete pixel value) while never ballooning into a huge
// mostly-empty section on tall/narrow viewports. Never use min-h-* here.

import BabylonHero, { type SceneVariant } from '@/components/3d/BabylonHero'

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  subtitle?: string
  variant?: SceneVariant
  height?: string
  /** Keep the 3D models small and top-right (long article titles) */
  compact3d?: boolean
}

export default function PageHero({ eyebrow, title, subtitle, variant = 'home', height = '52vh', compact3d }: PageHeroProps) {
  return (
    <section
      style={{
        // minHeight (not height): long titles on phones grow the hero instead of
        // pushing the eyebrow up under the navbar (CHG-2026-12-12-07). The canvas
        // wrapper is absolute inset:0, so its height stays concrete either way.
        minHeight: `max(360px, min(${height}, 560px))`,
        paddingTop: 'calc(var(--nav-h) + 24px)',
        position: 'relative',
        overflow: 'hidden',
        background: '#04040C',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      {/* 3D canvas — absolute fill, explicit height chain */}
      <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <BabylonHero variant={variant} compact={compact3d} />
      </div>

      {/* Blueprint grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(44,111,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(44,111,237,0.04) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }} />

      {/* Blue radial glow */}
      <div style={{
        position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 600, height: 300, pointerEvents: 'none',
        background: 'radial-gradient(ellipse, rgba(44,111,237,0.1) 0%, transparent 70%)',
      }} />

      {/* Bottom vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, transparent 30%, rgba(4,4,12,0.85) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        width: '100%', maxWidth: 1200, margin: '0 auto',
        padding: '0 var(--gutter) 48px',
      }}>
        <p
          style={{
            fontFamily: "var(--font-mono), monospace", fontSize: 13, color: 'var(--blue-bright)',
            textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12,
            opacity: 0, animation: 'fadeIn 0.8s 0.1s forwards',
          }}
        >
          {eyebrow}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-syne), sans-serif", fontWeight: 800,
            // 8vw on phones: "Development." is 10.9em wide and was cut off at 360px and under (CHG-2027-01-02-01)
            fontSize: 'clamp(1.5rem, 8vw, max(2rem, min(5.5vw, 4.2rem)))',
            lineHeight: 0.95, letterSpacing: '-0.03em',
            color: '#E4E4F0', marginBottom: subtitle ? 16 : 0,
            opacity: 0, animation: 'fadeUp 1s 0.2s cubic-bezier(0.16,1,0.3,1) forwards',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontFamily: "var(--font-outfit), sans-serif", fontSize: 'clamp(15px, 1.6vw, 17px)', color: 'var(--text-soft)',
              maxWidth: 560, lineHeight: 1.7, fontWeight: 300,
              opacity: 0, animation: 'fadeUp 1s 0.38s cubic-bezier(0.16,1,0.3,1) forwards',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
