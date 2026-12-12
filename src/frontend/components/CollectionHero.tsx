import Link from 'next/link'

export function CollectionHero({
  eyebrow,
  parentHref,
  parentLabel,
  summary,
  title,
  transparent = false,
}: {
  eyebrow?: string
  parentHref?: string
  parentLabel?: string
  summary?: string
  title: string
  transparent?: boolean
}) {
  return (
    <header
      className={`relative overflow-hidden text-white ${transparent ? 'bg-transparent' : 'bg-slate-950'}`}
    >
      <div className="absolute inset-y-0 right-0 w-2/5 bg-[radial-gradient(circle_at_center,rgba(30,74,155,0.45),transparent_70%)]" />
      <div className="relative mx-auto max-w-[92rem] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {parentHref && parentLabel ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
          >
            <Link className="transition-colors hover:text-white" href={parentHref}>
              {parentLabel}
            </Link>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              /
            </span>
            <span aria-current="page">{title}</span>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-5xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        {summary ? (
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">{summary}</p>
        ) : null}
      </div>
    </header>
  )
}
