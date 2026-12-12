import Link from 'next/link'

import type { Programme } from '@/payload-types'

const formatLevel = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

const departmentName = (programme: Programme): string | undefined =>
  typeof programme.department === 'object' ? programme.department.name : undefined

const intakeTotal = (programme: Programme): number | undefined => {
  if (!programme.intakes?.length) return undefined

  const datedRows = programme.intakes.filter((row) => row.academicYear)
  const latestYear = datedRows
    .map((row) => row.academicYear)
    .filter((year): year is string => Boolean(year))
    .sort((left, right) => right.localeCompare(left))[0]
  const rows = latestYear
    ? programme.intakes.filter((row) => row.academicYear === latestYear)
    : programme.intakes.filter((row) => !row.academicYear)

  return rows.reduce((total, row) => total + row.seats, 0)
}

export function ProgrammeCard({ programme }: { programme: Programme }) {
  const department = departmentName(programme)
  const seats = intakeTotal(programme)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover sm:p-8">
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-125" />
      <div className="relative flex items-start justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
          {programme.code}
        </p>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
          {formatLevel(programme.level)}
        </span>
      </div>

      <div className="relative mt-8">
        {department ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">{department}</p>
        ) : null}
        <h2 className="mt-2 text-2xl font-bold leading-tight text-title sm:text-3xl">
          <Link className="after:absolute after:inset-0" href={`/programmes/${programme.slug}`}>
            {programme.name}
          </Link>
        </h2>
        <p className="mt-3 text-sm font-semibold text-primary">{programme.degree}</p>
        {programme.cardDescription ? (
          <p className="mt-5 line-clamp-4 text-sm leading-6 text-body sm:text-base">
            {programme.cardDescription}
          </p>
        ) : null}
      </div>

      <dl className="relative mt-auto grid grid-cols-2 gap-x-4 gap-y-5 border-t border-slate-200 pt-7 text-sm">
        {programme.durationYears ? (
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Duration</dt>
            <dd className="mt-1 font-bold text-title">
              {programme.durationYears} year{programme.durationYears === 1 ? '' : 's'}
            </dd>
          </div>
        ) : null}
        {seats !== undefined ? (
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Intake</dt>
            <dd className="mt-1 font-bold text-title">{seats} seats</dd>
          </div>
        ) : null}
        {programme.establishedYear ? (
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Established
            </dt>
            <dd className="mt-1 font-bold text-title">{programme.establishedYear}</dd>
          </div>
        ) : null}
        {programme.specializations?.length ? (
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
              Focus areas
            </dt>
            <dd className="mt-1 font-bold text-title">{programme.specializations.length}</dd>
          </div>
        ) : null}
      </dl>

      <p className="relative mt-7 text-sm font-bold text-primary">View programme</p>
    </article>
  )
}
