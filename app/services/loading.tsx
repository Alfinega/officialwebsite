import { SkeletonPage, SkeletonRows } from '@/components/ui/Skeleton'

// CHG-2026-12-21-02 — services hub and service pages
export default function Loading() {
  return <SkeletonPage><SkeletonRows count={6} /></SkeletonPage>
}
