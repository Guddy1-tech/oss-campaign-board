import { useState } from "react"
import { Link, useParams } from "react-router-dom"

import ApplicationModal from "../../components/issue/ApplicationModal"
import { issues } from "../../data/Issues"

function Issue() {
  const { id } = useParams<{ id: string }>()
  const [isApplicationOpen, setIsApplicationOpen] = useState(false)
  const [hasApplied, setHasApplied] = useState(false)

  const issue = issues.find((item) => item.id === id)

  if (!issue) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-white">
            Issue not found
          </h1>

          <Link
            to="/issues"
            className="mt-6 inline-block text-sm text-slate-400 hover:text-white"
          >
            ← Back to issues
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        {/* Back link */}
        <Link
          to="/issues"
          className="mb-8 inline-block text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to issues
        </Link>

        {/* Issue header */}
        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
              {issue.difficulty}
            </span>

            <span className="text-sm text-slate-500">
              {issue.campaignId}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white">
            {issue.title}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">
            {issue.description}
          </p>
        </section>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">

          {/* Main content */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-xl font-semibold text-white">
              Requirements
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-400">
              <p>
                Implement this feature following the existing project
                architecture and coding conventions.
              </p>

              <p>
                The implementation should be responsive, accessible,
                and reusable where appropriate.
              </p>

              <p>
                Add appropriate tests for the functionality you introduce.
              </p>
            </div>

            <h2 className="mt-10 text-xl font-semibold text-white">
              Acceptance Criteria
            </h2>

            <ul className="mt-6 space-y-3">
              {[
                "Feature works correctly on desktop and mobile.",
                "Implementation follows the existing component structure.",
                "No TypeScript errors are introduced.",
                "Relevant tests are included.",
              ].map((criterion) => (
                <li
                  key={criterion}
                  className="flex gap-3 text-sm text-slate-400"
                >
                  <span className="text-green-400">✓</span>
                  {criterion}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-xl font-semibold text-white">
              Technologies
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {issue.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>

          </section>

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-lg font-semibold text-white">
              Work on this issue
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Apply to work on this issue and contribute to the project.
            </p>

            <button
  type="button"
  disabled={hasApplied}
  onClick={() => setIsApplicationOpen(true)}
  className={`mt-6 w-full rounded-lg px-4 py-3 text-sm font-semibold transition ${
    hasApplied
      ? "cursor-not-allowed bg-slate-800 text-slate-500"
      : "bg-white text-slate-950 hover:bg-slate-200"
  }`}
>
  {hasApplied ? "Application Submitted" : "Apply to Work"}
</button>

            <div className="mt-6 border-t border-slate-800 pt-6">

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">
                  Applicants
                </span>

                <span className="text-sm font-medium text-white">
                  {issue.applicants}
                </span>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-sm text-slate-500">
                  Difficulty
                </span>

                <span className="text-sm font-medium text-white">
                  {issue.difficulty}
                </span>
              </div>

            </div>

          </aside>
        </div>

       {isApplicationOpen && (
  <ApplicationModal
    issueTitle={issue.title}
    onClose={() => setIsApplicationOpen(false)}
    onSubmitted={() => {
      setHasApplied(true)
      setIsApplicationOpen(false)
    }}
  />
)}

      </div>
    </main>
  )
}

export default Issue