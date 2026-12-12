'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import type { Facility } from '@/payload-types'

const typeLabel = (value: NonNullable<Facility['type']>): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

const departmentName = (facility: Facility): string | undefined =>
  facility.department && typeof facility.department === 'object'
    ? facility.department.name
    : undefined

const departmentSlug = (facility: Facility): string | undefined =>
  facility.department && typeof facility.department === 'object'
    ? facility.department.slug
    : undefined

const searchValues = (facility: Facility): string[] => [
  facility.name,
  facility.location || '',
  facility.type || '',
  departmentName(facility) || '',
  ...(facility.lab?.software || []).map((software) => software.name),
  ...(facility.lab?.subjects || []).flatMap((subject) => [
    subject.name,
    subject.code || '',
    subject.classSemester || '',
  ]),
]

export function FacilityDirectory({ facilities }: { facilities: Facility[] }) {
  const [department, setDepartment] = useState('all')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'all' | 'campus' | 'laboratory'>('all')

  const departments = useMemo(() => {
    const entries = new Map<string, string>()
    for (const facility of facilities) {
      const slug = departmentSlug(facility)
      const name = departmentName(facility)
      if (slug && name) entries.set(slug, name)
    }
    return [...entries.entries()].sort((left, right) => left[1].localeCompare(right[1]))
  }, [facilities])

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return facilities.filter((facility) => {
      if (view === 'laboratory' && facility.type !== 'laboratory') return false
      if (view === 'campus' && facility.type === 'laboratory') return false
      if (department !== 'all' && departmentSlug(facility) !== department) return false
      if (!normalizedQuery) return true

      return searchValues(facility).some((value) => value.toLowerCase().includes(normalizedQuery))
    })
  }, [department, facilities, query, view])

  const clearFilters = () => {
    setDepartment('all')
    setQuery('')
    setView('all')
  }

  const viewOptions: { label: string; value: 'all' | 'campus' | 'laboratory' }[] = [
    { label: `All (${facilities.length})`, value: 'all' },
    {
      label: `Laboratories (${facilities.filter((item) => item.type === 'laboratory').length})`,
      value: 'laboratory',
    },
    {
      label: `Campus (${facilities.filter((item) => item.type !== 'laboratory').length})`,
      value: 'campus',
    },
  ]

  return (
    <section aria-labelledby="facility-directory-heading">
      <div className="border-b border-slate-200 pb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Directory</p>
        <div className="mt-2 gap-8 lg:flex lg:items-end lg:justify-between">
          <div>
            <h2
              className="text-3xl font-bold text-title sm:text-4xl"
              id="facility-directory-heading"
            >
              Laboratories and campus facilities
            </h2>
            <p aria-live="polite" className="mt-2 text-sm font-semibold text-muted">
              Showing {filtered.length} of {facilities.length} facilities
            </p>
          </div>
          <label className="mt-5 block w-full lg:mt-0 lg:max-w-md">
            <span className="sr-only">Search facilities</span>
            <input
              className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-3 text-base text-title outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search labs, subjects or software"
              type="search"
              value={query}
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div aria-label="Facility type" className="flex flex-wrap gap-2" role="group">
            {viewOptions.map(({ label, value }) => (
              <button
                aria-pressed={view === value}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${view === value ? 'bg-primary text-white' : 'border border-slate-300 bg-white text-body hover:border-primary/40 hover:text-primary'}`}
                key={value}
                onClick={() => setView(value)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-3 text-sm font-semibold text-muted">
            <span>Department</span>
            <select
              className="min-w-48 rounded-xl border border-slate-300 bg-white px-3 py-2 text-title outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
              onChange={(event) => setDepartment(event.target.value)}
              value={department}
            >
              <option value="all">All departments</option>
              {departments.map(([slug, name]) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((facility) => {
            const department = departmentName(facility)
            const subjects = facility.lab?.subjects?.length || 0
            const software = facility.lab?.software?.length || 0

            return (
              <article
                className="group relative flex min-h-64 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                key={facility.id}
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/[0.04] transition-transform duration-500 group-hover:scale-125" />
                <div className="relative flex items-start justify-between gap-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                    {facility.type ? typeLabel(facility.type) : 'Facility'}
                  </p>
                  {facility.location ? (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      {facility.location}
                    </span>
                  ) : null}
                </div>
                <h3 className="relative mt-7 text-xl font-bold leading-tight text-title group-hover:text-primary sm:text-2xl">
                  <Link
                    className="after:absolute after:inset-0"
                    href={`/facilities/${facility.slug}`}
                  >
                    {facility.name}
                  </Link>
                </h3>
                {department ? (
                  <p className="relative mt-3 text-sm font-semibold leading-5 text-muted">
                    {department}
                  </p>
                ) : (
                  <p className="relative mt-3 text-sm font-semibold text-muted">
                    Institute facility
                  </p>
                )}

                <dl className="relative mt-auto grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 text-sm">
                  {facility.type === 'laboratory' ? (
                    <>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                          Subjects
                        </dt>
                        <dd className="mt-1 font-bold text-title">{subjects}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                          Software
                        </dt>
                        <dd className="mt-1 font-bold text-title">{software}</dd>
                      </div>
                    </>
                  ) : (
                    <div className="col-span-2">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                        Profile
                      </dt>
                      <dd className="mt-1 font-bold text-primary">View facility details</dd>
                    </div>
                  )}
                </dl>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="mt-7 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-body">No facilities match the current filters.</p>
          <button
            className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white"
            onClick={clearFilters}
            type="button"
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}
