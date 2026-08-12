import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="text-lg font-bold text-white"
        >
          OSS Board
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Explore
          </Link>

          <Link
            to="/issues"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            Issues
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar