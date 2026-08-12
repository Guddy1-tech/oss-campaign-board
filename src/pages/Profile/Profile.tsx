import { Link, useParams } from "react-router-dom"

import { contributors } from "../../data/contributors"

function Profile() {
  const { username } = useParams<{ username: string }>()

  const contributor = contributors.find(
    (item) => item.username === username
  )

  if (!contributor) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold text-white">
            Contributor not found
          </h1>

          <Link
            to="/"
            className="mt-6 inline-block text-sm text-slate-400 hover:text-white"
          >
            ← Back to explore
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <Link
          to="/"
          className="mb-8 inline-block text-sm text-slate-400 hover:text-white"
        >
          ← Back to explore
        </Link>

        {/* Profile header */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-slate-800 text-2xl font-bold text-white">
              {contributor.name.charAt(0)}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">
                {contributor.name}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                @{contributor.username}
              </p>

              <p className="mt-4 max-w-2xl text-slate-400">
                {contributor.bio}
              </p>
            </div>

          </div>

          {/* Skills */}
          <div className="mt-8 border-t border-slate-800 pt-6">
            <p className="mb-3 text-sm font-medium text-slate-300">
              Skills
            </p>

            <div className="flex flex-wrap gap-2">
              {contributor.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-800 px-3 py-1.5 text-xs text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-500">
              Contributions
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {contributor.contributions}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-500">
              Merged PRs
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {contributor.mergedPRs}
            </p>
          </div>
        </section>

        {/* Contribution history placeholder */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-white">
            Contribution History
          </h2>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-800 py-12 text-center">
            <p className="text-sm text-slate-500">
              Contribution history will appear here.
            </p>
          </div>
        </section>

      </div>
    </main>
  )
}

export default Profile