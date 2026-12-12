import Link from 'next/link'

import { CollectionHero } from '@/frontend/components/CollectionHero'
import { PersonCard } from '@/frontend/components/people/PersonCard'
import type { DepartmentPageData } from '@/frontend/data/departments'

const formatLevel = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

export function DepartmentTemplate({
  department,
  facilities,
  people,
  programmes,
}: DepartmentPageData) {
  return (
    <article className="min-h-screen bg-white">
      <CollectionHero
        eyebrow={department.code || 'Academic department'}
        parentHref="/departments"
        parentLabel="Departments"
        summary={department.overview}
        title={department.name}
      />

      <section aria-label="Department overview" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [programmes.length, programmes.length === 1 ? 'Programme' : 'Programmes'],
            [people.length, people.length === 1 ? 'Person' : 'People'],
            [facilities.length, facilities.length === 1 ? 'Facility' : 'Facilities'],
            [department.code || 'MSIT', 'Department'],
          ].map(([value, label], index) => (
            <div
              className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
              key={label}
            >
              <p className="text-2xl font-bold text-title sm:text-3xl">{value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div>
            <section aria-labelledby="department-overview-heading">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">About</p>
              <h2
                className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                id="department-overview-heading"
              >
                Department overview
              </h2>
              <p className="mt-5 max-w-4xl text-base leading-8 text-body sm:text-lg">
                {department.overview}
              </p>
            </section>

            {department.vision || department.missions?.length ? (
              <section className="mt-12 grid gap-5 sm:mt-16 xl:grid-cols-2">
                {department.vision ? (
                  <div className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
                      Vision
                    </p>
                    <p className="mt-4 text-base leading-7 text-slate-200">{department.vision}</p>
                  </div>
                ) : null}
                {department.missions?.length ? (
                  <div className="rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      Mission
                    </p>
                    <ol className="mt-4 space-y-4 text-sm leading-6 text-body">
                      {department.missions.map((mission, index) => (
                        <li className="flex gap-3" key={mission.id || index}>
                          <span className="font-bold text-primary">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{mission.statement}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              On this page
            </p>
            <nav aria-label="Department sections" className="mt-4">
              <ul className="space-y-1 text-sm font-semibold text-body">
                <li>
                  <a
                    className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                    href="#programmes"
                  >
                    Programmes
                  </a>
                </li>
                <li>
                  <a
                    className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                    href="#people"
                  >
                    People
                  </a>
                </li>
                <li>
                  <a
                    className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                    href="#facilities"
                  >
                    Facilities
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>

        <section
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
          id="programmes"
        >
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Study</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Programmes</h2>
          </div>
          {programmes.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {programmes.map((programme) => (
                <article
                  className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-primary/30 hover:shadow-card"
                  key={programme.id}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {programme.degree}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-title group-hover:text-primary">
                    <Link
                      className="after:absolute after:inset-0"
                      href={`/programmes/${programme.slug}`}
                    >
                      {programme.name}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-muted">
                    {formatLevel(programme.level)}
                    {programme.durationYears ? ` · ${programme.durationYears} years` : ''}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-muted">
              No published programmes are currently linked to this department.
            </p>
          )}
        </section>

        <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="people">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Directory
              </p>
              <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">People</h2>
            </div>
            <Link className="text-sm font-bold text-primary hover:underline" href="/people">
              View directory
            </Link>
          </div>
          {people.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {people.map((person) => (
                <PersonCard key={person.id} person={person} />
              ))}
            </div>
          ) : (
            <p className="text-muted">
              No published people are currently linked to this department.
            </p>
          )}
        </section>

        <section
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
          id="facilities"
        >
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Infrastructure
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Facilities</h2>
          </div>
          {facilities.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {facilities.map((facility) => (
                <article
                  className="group relative rounded-2xl border border-slate-200 bg-surface p-6 transition hover:border-primary/30 hover:bg-white hover:shadow-card"
                  key={facility.id}
                >
                  {facility.type ? (
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                      {formatLevel(facility.type)}
                    </p>
                  ) : null}
                  <h3 className="mt-3 text-xl font-bold text-title group-hover:text-primary">
                    <Link
                      className="after:absolute after:inset-0"
                      href={`/facilities/${facility.slug}`}
                    >
                      {facility.name}
                    </Link>
                  </h3>
                  {facility.location ? (
                    <p className="mt-3 text-sm text-muted">{facility.location}</p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <p className="text-muted">
              No published facilities are currently linked to this department.
            </p>
          )}
        </section>
      </div>
    </article>
  )
}
