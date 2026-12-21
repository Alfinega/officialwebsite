import { SkeletonPage, SkeletonCards } from '@/components/ui/Skeleton'

// CHG-2026-12-21-02 — project cards (browser-frame screenshots)
export default function Loading() {
  return <SkeletonPage><SkeletonCards count={6} /></SkeletonPage>
}
