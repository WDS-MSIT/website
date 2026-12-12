'use client'

import Link from 'next/link'

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <article className="grid min-h-[75vh] place-items-center bg-red-50/30 px-4 py-20">
      <div className="w-full max-w-3xl rounded-[2rem] border border-red-100 bg-white p-8 text-center shadow-card sm:p-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
          Error 500 · Internal server error
        </p>
        <h1 className="mt-4 text-4xl font-black text-title sm:text-6xl">Something went wrong.</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-body">
          The website could not complete this request. Try the page again, or return to the homepage
          while the service recovers.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            className="rounded-xl bg-red-600 px-6 py-3 font-bold text-white"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
          <Link
            className="rounded-xl border border-slate-200 px-6 py-3 font-bold text-title"
            href="/"
          >
            Back to home
          </Link>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-muted">
          <a className="font-semibold hover:text-primary" href="mailto:director@msit.in">
            director@msit.in
          </a>
        </div>
      </div>
    </article>
  )
}
