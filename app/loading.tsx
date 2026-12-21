import { SkeletonPage, SkeletonCards } from '@/components/ui/Skeleton'

// Default skeleton for any page without its own — CHG-2026-12-21-02
export default function Loading() {
  return <SkeletonPage><SkeletonCards count={3} media={false} /></SkeletonPage>
}
