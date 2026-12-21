import { SkeletonPage, SkeletonArticle } from '@/components/ui/Skeleton'

// CHG-2026-12-21-02 — article
export default function Loading() {
  return <SkeletonPage heroHeight="46vh"><SkeletonArticle /></SkeletonPage>
}
