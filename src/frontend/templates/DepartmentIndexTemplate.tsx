import Link from 'next/link'

import { CollectionHero } from '@/frontend/components/CollectionHero'
import type { Department } from '@/payload-types'

export function DepartmentIndexTemplate({ departments }: { departments: Department[] }) {
  return (
    <article className="min-h-screen bg-surface">
      <CollectionHero eyebrow="Academic life" title="Departments" />
      <section className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        {departments.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {departments.map((department) => (
              <article
                className="group relative flex min-h-72 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover sm:p-8"
                key={department.id}
              >
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-125" />
                {department.code ? (
                  <p className="relative mb-8 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    {department.code}
                  </p>
                ) : null}
                <h2 className="relative text-2xl font-bold leading-tight text-title sm:text-3xl">
                  <Link
                    className="after:absolute after:inset-0"
                    href={`/departments/${department.slug}`}
                  >
                    {department.name}
                  </Link>
                </h2>
                <p className="relative mt-4 line-clamp-4 text-sm leading-6 text-muted sm:text-base">
                  {department.overview}
                </p>
                <p className="relative mt-auto flex items-center justify-between pt-8 text-sm font-bold text-primary">
                  <span>Explore department</span>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 place-items-center rounded-full bg-primary/5 transition group-hover:bg-primary group-hover:text-white"
                  >
                    →
                  </span>
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published departments are currently available.
          </p>
        )}
      </section>
    </article>
  )
}
