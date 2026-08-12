import { useMemo, useState } from "react"
import IssueCard from "../../components/issue/IssueCard"
import { issues } from "../../data/Issues"

type Difficulty = "All" | "Beginner" | "Intermediate" | "Advanced"

function Issues() {
  const [search, setSearch] = useState("")
  const [difficulty, setDifficulty] = useState<Difficulty>("All")
  const [technology, setTechnology] = useState("All")

  const technologies = useMemo(() => {
    const values = issues.flatMap((issue) => issue.technologies)

    return ["All", ...new Set(values)]
  }, [])

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const searchTerm = search.toLowerCase().trim()

      const matchesSearch =
        issue.title.toLowerCase().includes(searchTerm) ||
        issue.description.toLowerCase().includes(searchTerm)

      const matchesDifficulty =
        difficulty === "All" || issue.difficulty === difficulty

      const matchesTechnology =
        technology === "All" ||
        issue.technologies.includes(technology)

      return (
        matchesSearch &&
        matchesDifficulty &&
        matchesTechnology
      )
    })
  }, [search, difficulty, technology])

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-slate-400">
            Open Source
          </p>

          <h1 className="text-4xl font-bold text-white">
            Find issues to work on
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Browse open-source issues and find opportunities that
            match your skills and experience.
          </p>
        </section>

        {/* Search */}
        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <label
            htmlFor="issue-search"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Search issues
          </label>

          <input
            id="issue-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by issue title or description..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-slate-500"
          />

          {/* Difficulty */}
          <div className="mt-6">
            <p className="mb-3 text-sm font-medium text-slate-300">
              Difficulty
            </p>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  "All",
                  "Beginner",
                  "Intermediate",
                  "Advanced",
                ] as Difficulty[]
              ).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficulty(level)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    difficulty === level
                      ? "bg-white text-slate-950"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Technology */}
          <div className="mt-6">
            <p className="mb-3 text-sm font-medium text-slate-300">
              Technology
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTechnology(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    technology === item
                      ? "bg-white text-slate-950"
                      : "bg-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results header */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            {filteredIssues.length}{" "}
            {filteredIssues.length === 1 ? "issue" : "issues"} found
          </p>

          {(search ||
            difficulty !== "All" ||
            technology !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("")
                setDifficulty("All")
                setTechnology("All")
              }}
              className="text-sm text-slate-400 hover:text-white"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Results */}
        {filteredIssues.length > 0 ? (
          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredIssues.map((issue) => (
              <IssueCard
                key={issue.id}
                issue={issue}
              />
            ))}
          </section>
        ) : (
          <section className="rounded-2xl border border-dashed border-slate-800 py-16 text-center">
            <h2 className="text-xl font-semibold text-white">
              No issues found
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filters.
            </p>
          </section>
        )}
      </div>
    </main>
  )
}

export default Issues