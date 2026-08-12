import { useState } from "react"

type ApplicationModalProps = {
  issueTitle: string
  onClose: () => void
  onSubmitted: () => void
}

function ApplicationModal({
  issueTitle,
  onClose,
  onSubmitted,
}: ApplicationModalProps) {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!message.trim()) {
      setError("Please explain why you want to work on this issue.")
      return
    }

    setError("")
    onSubmitted()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="application-title"
              className="text-xl font-semibold text-white"
            >
              Apply to work on this issue
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {issueTitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xl text-slate-500 hover:text-white"
            aria-label="Close application modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <label
            htmlFor="application-message"
            className="text-sm font-medium text-slate-300"
          >
            Why would you like to work on this issue?
          </label>

          <textarea
            id="application-message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value)
              setError("")
            }}
            placeholder="Tell the maintainer about your approach..."
            rows={6}
            className="mt-2 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-slate-500"
          />

          {error && (
            <p className="mt-2 text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2.5 text-sm text-slate-400 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-slate-200"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationModal