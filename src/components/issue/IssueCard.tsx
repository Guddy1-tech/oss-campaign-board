import { Link } from "react-router-dom"
import type { Issue } from "../../types"

type IssueCardProps = {
  issue: Issue
}

function IssueCard({ issue }: IssueCardProps) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-slate-700">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
            {issue.campaignId}
          </p>

          <h2 className="text-lg font-semibold text-white">
            {issue.title}
          </h2>
        </div>

        <span className="shrink-0 rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {issue.difficulty}
        </span>
      </div>

      <p className="mb-5 line-clamp-3 text-sm leading-6 text-slate-400">
        {issue.description}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {issue.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="mb-5 flex items-center justify-between border-t border-slate-800 pt-4 text-xs text-slate-500">
        <span>{issue.applicants} applicants</span>
        <span>{issue.labels.length} labels</span>
      </div>

      <Link
        to={`/issues/${issue.id}`}
        className="block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-medium text-slate-950 transition hover:bg-slate-200"
      >
        View Issue
      </Link>
    </article>
  )
}

export default IssueCard