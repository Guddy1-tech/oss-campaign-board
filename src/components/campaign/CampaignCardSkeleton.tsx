import Skeleton from "../ui/Skeleton"

function CampaignCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <Skeleton className="h-3 w-20" />

      <Skeleton className="mt-4 h-7 w-36" />

      <Skeleton className="mt-4 h-16 w-full" />

      <div className="mt-5 flex gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>

      <div className="mt-6 flex justify-between border-t border-slate-800 pt-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  )
}

export default CampaignCardSkeleton