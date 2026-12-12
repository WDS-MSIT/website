import { CollectionHero } from '@/frontend/components/CollectionHero'
import { ProgrammeCard } from '@/frontend/components/programmes/ProgrammeCard'
import type { Programme } from '@/payload-types'

const departmentName = (programme: Programme): string =>
  typeof programme.department === 'object' ? programme.department.name : 'Institute programmes'

const departmentOrder = (programme: Programme): number =>
  typeof programme.department === 'object'
    ? programme.department.sortOrder
    : Number.MAX_SAFE_INTEGER

const currentIntake = (programme: Programme): number => {
  if (!programme.intakes?.length) return 0

  const latestYear = programme.intakes
    .map((row) => row.academicYear)
    .filter((year): year is string => Boolean(year))
    .sort((left, right) => right.localeCompare(left))[0]
  const rows = latestYear
    ? programme.intakes.filter((row) => row.academicYear === latestYear)
    : programme.intakes.filter((row) => !row.academicYear)

  return rows.reduce((total, row) => total + row.seats, 0)
}

export function ProgrammeIndexTemplate({ programmes }: { programmes: Programme[] }) {
  const groups = new Map<string, Programme[]>()

  for (const programme of programmes) {
    const name = departmentName(programme)
    groups.set(name, [...(groups.get(name) || []), programme])
  }

  const departmentCount = new Set(programmes.map(departmentName)).size
  const intake = programmes.reduce((total, programme) => total + currentIntake(programme), 0)
  const specializationCount = programmes.reduce(
    (total, programme) => total + (programme.specializations?.length || 0),
    0,
  )

  return (
    <article className="min-h-screen bg-surface">
      <CollectionHero eyebrow="Academics" title="Programmes" />

      {programmes.length ? (
        <section aria-label="Programme overview" className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {[
              [programmes.length, programmes.length === 1 ? 'Programme' : 'Programmes'],
              [departmentCount, departmentCount === 1 ? 'Department' : 'Departments'],
              [intake, 'Current intake'],
              [specializationCount, 'Focus areas'],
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
      ) : null}

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        {groups.size ? (
          <div className="space-y-14 sm:space-y-20">
            {[...groups.entries()]
              .sort(([, left], [, right]) => departmentOrder(left[0]) - departmentOrder(right[0]))
              .map(([name, items]) => (
                <section aria-labelledby={`programme-group-${items[0].id}`} key={name}>
                  <div className="mb-7 border-b border-slate-200 pb-5 sm:flex sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Department
                      </p>
                      <h2
                        className="mt-2 text-3xl font-bold text-title sm:text-4xl"
                        id={`programme-group-${items[0].id}`}
                      >
                        {name}
                      </h2>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-muted sm:mt-0">
                      {items.length} {items.length === 1 ? 'programme' : 'programmes'}
                    </p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((programme) => (
                      <ProgrammeCard key={programme.id} programme={programme} />
                    ))}
                  </div>
                </section>
              ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published programmes are currently available.
          </p>
        )}
      </div>
    </article>
  )
}
