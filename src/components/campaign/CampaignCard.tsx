import type { Campaign } from "../../types"
import { Link } from "react-router-dom"


type CampaignCardProps = {
  campaign: Campaign
}

function CampaignCard({ campaign }: CampaignCardProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition hover:-translate-y-1 hover:border-slate-700">
   <Link
  to={`/campaigns/${campaign.id}`}
  className="block rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-slate-700"
>
  <div>
    <p className="mb-2 text-xs uppercase tracking-wider text-slate-500">
      Campaign
    </p>

    <h2 className="text-xl font-semibold text-white">
      {campaign.name}
    </h2>

    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
      {campaign.description}
    </p>

    <div className="mt-5 flex flex-wrap gap-2">
      {campaign.technologies.map((technology) => (
        <span
          key={technology}
          className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
        >
          {technology}
        </span>
      ))}
    </div>

    <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-500">
      <span>{campaign.issueCount} issues</span>
      <span>{campaign.contributorCount} contributors</span>
    </div>
  </div>
</Link>

      {/* Campaign action */}
      <button
        type="button"
        className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
      >
        View Campaign
      </button>
    </article>
  )
}

export default CampaignCard