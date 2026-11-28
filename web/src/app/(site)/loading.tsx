import { PageLoader } from "@/shared/components/page-loader"

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-cream">
      <PageLoader />
    </div>
  )
}
