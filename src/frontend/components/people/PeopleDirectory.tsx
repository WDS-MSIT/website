'use client'

import { Search } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'

import { PersonCard } from '@/frontend/components/people/PersonCard'
import type { Person } from '@/payload-types'

type DirectoryFilter = {
  label: string
  value: string
}

const referenceDepartments = [
  'All',
  'Governing Body',
  'Administration',
  'CSE',
  'IT',
  'ECE',
  'EEE',
  'Applied Sciences',
]

const departmentAliases = (person: Person): string[] =>
  (person.departments || [])
    .filter((department) => typeof department === 'object')
    .flatMap((department) =>
      typeof department === 'object' ? [department.name, department.code || ''] : [],
    )

const departmentLabels = (person: Person): string[] =>
  (person.departments || [])
    .filter((department) => typeof department === 'object')
    .map((department) => {
      if (typeof department !== 'object') return ''
      const code = department.code || ''
      return referenceDepartments.some((label) => label.toLowerCase() === code.toLowerCase())
        ? code
        : department.name
    })
    .filter(Boolean)

function filtersForPeople(records: Person[]): DirectoryFilter[] {
  const dynamicDepartments = new Set<string>()
  records.forEach((person) =>
    departmentLabels(person).forEach((name) => {
      if (
        name &&
        !referenceDepartments.some((reference) => reference.toLowerCase() === name.toLowerCase())
      )
        dynamicDepartments.add(name)
    }),
  )
  return [
    ...referenceDepartments.map((label) => ({ label, value: label })),
    ...[...dynamicDepartments].sort().map((label) => ({ label, value: label })),
  ]
}

export function PeopleDirectory({ people }: { people: Person[] }) {
  const searchParams = useSearchParams()
  const filters = useMemo<DirectoryFilter[]>(() => filtersForPeople(people), [people])

  const [activeFilter, setActiveFilter] = useState(() => {
    const department = searchParams.get('dept')
    if (!department) return 'All'
    const match = filtersForPeople(people).find(
      (filter) =>
        filter.label.toLowerCase() === department.toLowerCase() ||
        filter.value.toLowerCase() === department.toLowerCase(),
    )
    return match ? match.value : 'All'
  })
  const [query, setQuery] = useState(() => searchParams.get('search') ?? '')

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const department = searchParams.get('dept')
      if (department) {
        const match = filters.find(
          (filter) =>
            filter.label.toLowerCase() === department.toLowerCase() ||
            filter.value.toLowerCase() === department.toLowerCase(),
        )
        if (match) setActiveFilter(match.value)
      }
      const search = searchParams.get('search')
      if (search !== null) setQuery(search)
    })
    return () => cancelAnimationFrame(frame)
  }, [filters, searchParams])

  const filteredPeople = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    return people.filter((person) => {
      const names = departmentLabels(person)
      const aliases = departmentAliases(person)
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Governing Body' && person.personTypes.includes('governance')) ||
        (activeFilter === 'Administration' && person.personTypes.includes('administration')) ||
        names.some((name) => name.toLowerCase() === activeFilter.toLowerCase())

      if (!matchesFilter) return false
      if (!normalizedQuery) return true

      const searchable = [
        person.name,
        person.primaryDesignation || '',
        person.biography || '',
        ...(person.researchInterests || []).map((item) => item.label),
        ...aliases,
      ]
        .join(' ')
        .toLocaleLowerCase()

      return searchable.includes(normalizedQuery)
    })
  }, [activeFilter, people, query])

  return (
    <>
      <section className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 shadow-card backdrop-blur-xl">
        <div className="mx-auto flex max-w-[92rem] flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4 md:flex-row md:items-center md:justify-between">
          <label className="group relative block w-full md:w-96">
            <span className="sr-only">Search people</span>
            <span
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-primary"
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </span>
            <input
              className="w-full rounded-2xl border-2 border-transparent bg-slate-100 py-3 pl-11 pr-4 text-sm font-medium text-title outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search names, skills, or roles..."
              type="search"
              value={query}
            />
          </label>
          <div
            aria-label="Filter people"
            className="flex flex-wrap gap-1.5 overflow-x-auto pb-1 sm:gap-2 md:justify-end"
            role="group"
          >
            {filters.map((filter) => (
              <button
                className={`whitespace-nowrap rounded-xl border-2 px-3 py-1.5 text-xs font-bold transition sm:rounded-2xl sm:px-5 sm:py-2.5 sm:text-sm ${
                  activeFilter === filter.value
                    ? 'border-slate-900 bg-slate-900 text-white shadow-md shadow-slate-900/30'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                type="button"
              >
                {filter.label}
                {filter.label === 'Applied Sciences' ? (
                  <span className="ml-1 font-medium text-primary">(1st Year)</span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto min-h-[26rem] max-w-[92rem] px-4 py-8 sm:px-6 sm:py-14">
        {filteredPeople.length ? (
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5">
            {filteredPeople.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
            <h2 className="text-2xl font-bold text-title">No matching profiles</h2>
            <p className="mt-2 text-muted">Try another name, role, department, or filter.</p>
          </div>
        )}
      </section>
    </>
  )
}
