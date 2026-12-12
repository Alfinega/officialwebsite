'use client'

import { Engine, Scene } from 'react-babylonjs'
import { Color4 } from '@babylonjs/core/Maths/math'
import { Suspense, lazy } from 'react'
import type { SceneVariant } from './BabylonHero'
import { ResponsiveRig } from './babylon-shared'

// The modelled scenes (toolkit + models + compositions) load as one chunk after
// the engine; each page builds only its own scene from it (CHG-2026-12-12-10).
const HeroScene = lazy(() => import('./scenes'))

export default function BabylonSceneInner({ variant, compact }: { variant: SceneVariant; compact?: boolean }) {
  return (
    <Engine antialias adaptToDeviceRatio renderOptions={{ whenVisibleOnly: true }} style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true" tabIndex={-1}>
      <Scene clearColor={new Color4(0, 0, 0, 0)}>
        <Suspense fallback={null}>
          <HeroScene variant={variant} compact={compact} />
        </Suspense>
        <ResponsiveRig />
      </Scene>
    </Engine>
  )
}
