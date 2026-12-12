'use client'

import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

import type { PeopleDirectoryPage, Person } from '@/payload-types'

type Metric = NonNullable<PeopleDirectoryPage['metrics']>[number]

const metricKey = (
  label: string,
): 'faculty' | 'publications' | 'departments' | 'experience' | undefined => {
  const value = label.toLowerCase()
  if (value.includes('faculty')) return 'faculty'
  if (value.includes('publication')) return 'publications'
  if (value.includes('department')) return 'departments'
  if (value.includes('experience')) return 'experience'
  return undefined
}

export function DirectoryMetrics({
  metrics,
  people,
}: {
  metrics?: Metric[] | null
  people: Person[]
}) {
  const [active, setActive] = useState<Metric | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!active) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [active])
  useEffect(() => {
    if (!active) triggerRef.current?.focus()
  }, [active])
  const aggregates = useMemo(() => {
    const departments = new Map<string, string>()
    people.forEach((person) =>
      (person.departments || []).forEach((department) => {
        if (typeof department === 'object')
          departments.set(String(department.id), department.code || department.name)
      }),
    )
    return {
      departments: String(departments.size),
      faculty: String(people.filter((person) => person.personTypes.includes('faculty')).length),
    }
  }, [people])

  const displayMetrics = (metrics || []).map((metric) => {
    const key = metricKey(metric.label)
    if (key === 'faculty' && aggregates.faculty !== '0')
      return { ...metric, value: aggregates.faculty }
    if (key === 'departments' && aggregates.departments !== '0')
      return { ...metric, value: aggregates.departments }
    return metric
  })

  if (!displayMetrics.length) return null

  return (
    <>
      <section aria-label="Directory figures" className="relative z-10 -mt-6 px-4 sm:-mt-8 sm:px-6">
        <div className="mx-auto grid max-w-[92rem] grid-cols-4 gap-0.5 rounded-2xl bg-white p-1 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/80 sm:gap-1 sm:p-2">
          {displayMetrics.slice(0, 4).map((metric, index) => (
            <button
              className="group rounded-xl px-1 py-2.5 text-center outline-none transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary/40 sm:px-5 sm:py-4 sm:text-left"
              key={metric.id || `${metric.label}-${index}`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget
                setActive(metric)
              }}
              type="button"
            >
              <div className="flex items-baseline justify-center gap-2 sm:justify-start">
                <span className="font-[Libre_Baskerville,serif] text-base font-bold leading-none tabular-nums text-primary sm:text-3xl">
                  {metric.value}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-primary sm:block"
                />
              </div>
              <div className="mt-1 text-[8.5px] font-semibold uppercase leading-tight tracking-wide text-slate-600 sm:mt-1.5 sm:text-xs sm:tracking-wider">
                {metric.label}
              </div>
            </button>
          ))}
        </div>
      </section>
      {active ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close metric details"
              className="absolute right-4 top-4 rounded-full bg-slate-100 p-2 text-slate-500 hover:text-slate-900"
              onClick={() => setActive(null)}
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Directory figure
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              {active.value} {active.label}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {active.description ||
                'This figure is maintained in the published People directory record.'}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
