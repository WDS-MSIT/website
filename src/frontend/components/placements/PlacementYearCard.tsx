import Link from 'next/link'

import type { PlacementYear } from '@/payload-types'

const statusLabel = (status: PlacementYear['placementStatus']): string =>
  status === 'ongoing' ? 'Ongoing' : 'Final'

export function PlacementYearCard({ placement }: { placement: PlacementYear }) {
  const statistics = [
    placement.offerCount != null ? `${placement.offerCount} offers` : undefined,
    placement.highestPackageLpa != null ? `${placement.highestPackageLpa} LPA highest` : undefined,
    placement.averagePackageLpa != null ? `${placement.averagePackageLpa} LPA average` : undefined,
  ].filter((value): value is string => Boolean(value))

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover sm:p-8">
      <div className="absolute -right-14 -top-16 text-[9rem] font-black leading-none text-primary/[0.035] transition-transform duration-500 group-hover:scale-105 sm:text-[11rem]">
        {String(placement.year).slice(-2)}
      </div>
      <div className="relative flex items-start justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Batch of</p>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
          {statusLabel(placement.placementStatus)}
        </span>
      </div>

      <h2 className="relative mt-7 text-5xl font-black tabular-nums text-title sm:text-6xl">
        <Link className="after:absolute after:inset-0" href={`/placements/${placement.year}`}>
          {placement.year}
        </Link>
      </h2>

      {placement.narrativeNotes ? (
        <p className="relative mt-4 line-clamp-3 text-sm leading-6 text-body">
          {placement.narrativeNotes}
        </p>
      ) : null}

      {statistics.length ? (
        <ul className="relative mt-7 grid gap-2 border-t border-slate-200 pt-6 text-sm font-semibold text-body">
          {statistics.map((statistic) => (
            <li className="flex items-center gap-3" key={statistic}>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
              {statistic}
            </li>
          ))}
        </ul>
      ) : (
        <p className="relative mt-7 border-t border-slate-200 pt-6 text-sm text-muted">
          Open the record for the official report.
        </p>
      )}

      <p className="relative mt-auto pt-7 text-sm font-bold text-primary">View placement record</p>
    </article>
  )
}
