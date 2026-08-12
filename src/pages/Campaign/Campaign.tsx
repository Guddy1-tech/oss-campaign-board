import { Link, useParams } from "react-router-dom"

import { campaigns } from "../../data/campaigns"
import { issues } from "../../data/Issues"

function Campaign() {
  const { id } = useParams<{ id: string }>()

  const campaign = campaigns.find((item) => item.id === id)

  if (!campaign) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold text-white">
            Campaign not found
          </h1>

          <Link
            to="/"
            className="mt-6 inline-block text-sm text-slate-400 hover:text-white"
          >
            ← Back to campaigns
          </Link>
        </div>
      </main>
    )
  }

  const campaignIssues = issues.filter(
    (issue) => issue.campaignId === campaign.id
  )

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Back */}
        <Link
          to="/"
          className="mb-8 inline-block text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to campaigns
        </Link>

        {/* Campaign header */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-wider text-slate-500">
                Open Source Campaign
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-white">
                {campaign.name}
              </h1>

              <p className="mt-4 text-lg leading-8 text-slate-400">
                {campaign.description}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 px-6 py-4 text-center">
              <p className="text-3xl font-bold text-white">
                {campaign.issueCount}
              </p>

              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
                Issues
              </p>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-8 border-t border-slate-800 pt-6">
            <p className="mb-3 text-sm font-medium text-slate-300">
              Technologies
            </p>

            <div className="flex flex-wrap gap-2">
              {campaign.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-500">
              Open Issues
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {campaignIssues.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-500">
              Contributors
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {campaign.contributorCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-500">
              Technologies
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {campaign.technologies.length}
            </p>
          </div>

        </section>

        {/* Issues */}
        <section className="mt-12">

          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-wider text-slate-500">
                Contribution opportunities
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                Open Issues
              </h2>
            </div>

            <Link
              to="/issues"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              View all →
            </Link>
          </div>

          {campaignIssues.length > 0 ? (
            <div className="space-y-4">
              {campaignIssues.map((issue) => (
                <article
                  key={issue.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                          {issue.difficulty}
                        </span>

                        {issue.labels.map((label) => (
                          <span
                            key={label}
                            className="rounded-full bg-slate-950 px-3 py-1 text-xs text-slate-500"
                          >
                            {label}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-lg font-semibold text-white">
                        {issue.title}
                      </h3>

                      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                        {issue.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {issue.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="text-xs text-slate-500"
                          >
                            #{technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Link
                        to={`/issues/${issue.id}`}
                        className="inline-block rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                      >
                        View Issue
                      </Link>
                    </div>

                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-800 py-16 text-center">
              <h3 className="font-semibold text-white">
                No open issues
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                This campaign currently has no available issues.
              </p>
            </div>
          )}

        </section>
      </div>
    </main>
  )
}

export default Campaign