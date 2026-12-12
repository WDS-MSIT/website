import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import type { Person } from '@/payload-types'

const personTypeLabels: Record<Person['personTypes'][number], string> = {
  administration: 'Administration',
  'committee-member': 'Committee member',
  external: 'External member',
  faculty: 'Faculty',
  governance: 'Governing Body',
  leadership: 'Leadership',
  'library-staff': 'Library staff',
  'placement-staff': 'Placement staff',
  'society-member': 'Society member',
  student: 'Student',
  'technical-staff': 'Technical staff',
}

const departmentNames = (person: Person): string[] =>
  (person.departments || [])
    .filter((department) => typeof department === 'object')
    .map((department) => (typeof department === 'object' ? department.code || department.name : ''))
    .filter(Boolean)

export function PersonCard({ person }: { person: Person }) {
  const departments = departmentNames(person)
  const label = departments[0] || personTypeLabels[person.personTypes[0]]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-card transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover sm:rounded-3xl sm:p-5">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative z-10 mb-3 flex items-start gap-2.5 sm:mb-5 sm:flex-row sm:gap-4">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-surface p-0.5 shadow-inner sm:h-16 sm:w-16 sm:rounded-2xl sm:p-1">
          <CmsImage
            alt={`Portrait of ${person.name}`}
            className="h-full w-full object-cover"
            legacyUrl={person.legacyPhotoUrl}
            media={person.photo}
          />
        </div>
        <div className="min-w-0 flex-1">
          {label ? (
            <p
              className={`mb-1.5 inline-flex rounded-md px-1.5 py-0.5 text-[9px] font-bold uppercase leading-snug tracking-wide transition-colors sm:mb-2 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-[11px] ${label === 'Governance' ? 'border border-primary/20 bg-primary/5 text-primary' : 'bg-surface text-muted group-hover:bg-primary/10 group-hover:text-primary'}`}
            >
              {label}
              {label === 'Applied Sciences' ? (
                <span className="ml-1 font-bold text-primary/70">(1st Year)</span>
              ) : null}
            </p>
          ) : null}
          <h2 className="mb-1 line-clamp-2 text-sm font-bold leading-tight text-title transition-colors group-hover:text-primary sm:text-base xl:text-lg">
            <Link className="after:absolute after:inset-0" href={`/people/${person.slug}`}>
              {person.name}
            </Link>
          </h2>
          {person.primaryDesignation ? (
            <p className="line-clamp-2 text-[11px] font-medium leading-snug text-muted sm:text-sm">
              {person.primaryDesignation}
            </p>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 mt-auto pt-4 sm:pt-5">
        {departments.length > 1 ? (
          <p className="mb-3 text-xs leading-5 text-slate-500">{departments.join(' · ')}</p>
        ) : null}
        <p className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold uppercase tracking-wider text-slate-900 transition-colors group-hover:text-blue-700 sm:text-sm">
          <span>Full details</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1.5">
            →
          </span>
        </p>
      </div>
    </article>
  )
}
