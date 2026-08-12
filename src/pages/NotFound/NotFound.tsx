import { Link } from "react-router-dom"

function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950 px-6">
      <div className="max-w-lg text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
          404
        </p>

        <h1 className="mt-3 text-4xl font-bold text-white">
          Page not found
        </h1>

        <p className="mt-4 leading-7 text-slate-400">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-8 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
          >
            Back to Explore
          </Link>

          <Link
            to="/issues"
            className="rounded-lg border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            Browse Issues
          </Link>
        </div>
      </div>
    </main>
  )
}

export default NotFound