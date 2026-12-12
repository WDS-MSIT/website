import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <article className="min-h-[75vh] bg-surface px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-2xl sm:p-12">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-300">
            Error 404 · Route not found
          </p>
          <p className="mt-8 font-mono text-sm leading-7 text-slate-400">
            The requested academic page, document or directory is not available at this address.
          </p>
          <div className="mt-10 border-t border-slate-800 pt-6 font-mono text-xs text-slate-500">
            guest@msit:~$ search the published CMS
          </div>
        </section>
        <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-card sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Page not found
          </p>
          <h1 className="mt-3 text-4xl font-black text-title sm:text-6xl">Lost on campus?</h1>
          <p className="mt-5 leading-7 text-body">
            The page may have moved to a new canonical route. Search the live website or return to
            one of the main directories.
          </p>
          <form
            action="/search"
            className="mt-8 flex gap-2 rounded-2xl border border-slate-200 bg-surface p-2"
          >
            <label className="sr-only" htmlFor="not-found-search">
              Search website
            </label>
            <input
              className="min-w-0 flex-1 bg-transparent px-4 outline-none"
              id="not-found-search"
              name="q"
              placeholder="Search courses, people, placements…"
              type="search"
            />
            <button className="rounded-xl bg-primary px-5 py-3 font-bold text-white" type="submit">
              Search
            </button>
          </form>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              ['Home', '/'],
              ['People', '/people'],
              ['Programmes', '/programmes'],
              ['Placements', '/placements'],
            ].map(([label, href]) => (
              <Link
                className="rounded-xl border border-slate-200 p-4 font-bold text-title hover:border-primary/30 hover:text-primary"
                href={href}
                key={href}
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
