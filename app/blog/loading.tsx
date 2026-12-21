import { SkeletonPage, SkeletonCards } from '@/components/ui/Skeleton'

// CHG-2026-12-21-02 — blog index
export default function Loading() {
  return <SkeletonPage><SkeletonCards count={9} media={false} /></SkeletonPage>
}
