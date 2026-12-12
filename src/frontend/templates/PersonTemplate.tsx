import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import { findSafeHref } from '@/frontend/data/urls'
import type { Person } from '@/payload-types'

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

export function PersonTemplate({ person }: { person: Person }) {
  const detailedProfile =
    person.detailedProfile && typeof person.detailedProfile === 'object'
      ? person.detailedProfile
      : undefined
  const profileHref = findSafeHref(
    detailedProfile?.url || detailedProfile?.legacyUrl || person.legacyProfileUrl,
  )
  const departments = (person.departments || []).filter(
    (department) => typeof department === 'object',
  )

  return (
    <article className="min-h-screen bg-surface">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(30,74,155,0.5),transparent_68%)]" />
        <div className="relative mx-auto flex max-w-[92rem] flex-col gap-7 px-4 py-12 sm:px-6 sm:py-16 md:flex-row md:items-center lg:py-20">
          <div className="h-36 w-36 shrink-0 overflow-hidden rounded-3xl border-4 border-white/10 bg-slate-800 shadow-2xl sm:h-44 sm:w-44">
            <CmsImage
              alt={`Portrait of ${person.name}`}
              className="h-full w-full object-cover"
              legacyUrl={person.legacyPhotoUrl}
              media={person.photo}
            />
          </div>
          <div className="min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
            >
              <Link className="hover:text-white" href="/people">
                People
              </Link>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                /
              </span>
              <span aria-current="page">{person.name}</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              {person.personTypes.map(label).join(' · ')}
            </p>
            <h1 className="mt-3 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {person.name}
            </h1>
            {person.primaryDesignation ? (
              <p className="mt-4 text-base font-medium text-slate-300 sm:text-lg">
                {person.primaryDesignation}
              </p>
            ) : null}
            {departments.length ? (
              <p className="mt-3 flex flex-wrap gap-2">
                {departments.map((department) =>
                  typeof department === 'object' ? (
                    <Link
                      className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold text-white hover:bg-white/10"
                      href={`/departments/${department.slug}`}
                      key={department.id}
                    >
                      {department.name}
                    </Link>
                  ) : null,
                )}
              </p>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[92rem] gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.65fr)] lg:gap-14">
        <div className="space-y-10">
          {person.biography ? (
            <section
              aria-labelledby="person-biography-heading"
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Profile</p>
              <h2 className="mt-2 text-3xl font-bold text-title" id="person-biography-heading">
                Biography
              </h2>
              <p className="mt-5 text-base leading-8 text-body">{person.biography}</p>
            </section>
          ) : null}
          {person.qualifications?.length ? (
            <section
              aria-labelledby="person-qualifications-heading"
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h2 className="text-2xl font-bold text-title" id="person-qualifications-heading">
                Qualifications
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {person.qualifications.map((qualification, index) => (
                  <li
                    className="rounded-2xl bg-surface px-4 py-3 text-sm font-medium leading-6 text-body"
                    key={qualification.id || index}
                  >
                    {qualification.qualification}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {person.researchInterests?.length ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-title">Research interests and focus areas</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {person.researchInterests.map((interest, index) => (
                  <li
                    className="rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary"
                    key={interest.id || index}
                  >
                    {interest.label}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {person.coursesTaught?.length ? (
            <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-title">Courses and academic contributions</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {person.coursesTaught.map((course, index) => (
                  <li
                    className="rounded-2xl bg-surface px-4 py-3 text-sm leading-6 text-body"
                    key={course.id || index}
                  >
                    {course.label}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {person.roles?.length ? (
            <section
              aria-labelledby="person-roles-heading"
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h2 className="text-2xl font-bold text-title" id="person-roles-heading">
                Roles
              </h2>
              <div className="mt-5 space-y-3">
                {person.roles.map((role, index) => (
                  <article
                    className="rounded-2xl border border-slate-200 p-4"
                    key={role.id || index}
                  >
                    <p className="font-bold text-title">{role.title || label(role.type)}</p>
                    {role.context ? (
                      <p className="mt-1 text-sm text-muted">{role.context}</p>
                    ) : null}
                    {role.department && typeof role.department === 'object' ? (
                      <Link
                        className="mt-2 inline-block text-sm font-bold text-primary hover:underline"
                        href={`/departments/${role.department.slug}`}
                      >
                        {role.department.name}
                      </Link>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Contact and profile
          </p>
          <dl className="mt-5 space-y-5 text-sm">
            {person.email ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</dt>
                <dd className="mt-1 break-all font-semibold text-title">
                  <a className="hover:text-primary" href={`mailto:${person.email}`}>
                    {person.email}
                  </a>
                </dd>
              </div>
            ) : null}
            {person.phone ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</dt>
                <dd className="mt-1 font-semibold text-title">
                  <a className="hover:text-primary" href={`tel:${person.phone}`}>
                    {person.phone}
                  </a>
                </dd>
              </div>
            ) : null}
            {person.vidwanId ? (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  VIDWAN ID
                </dt>
                <dd className="mt-1 font-semibold text-title">{person.vidwanId}</dd>
              </div>
            ) : null}
          </dl>
          {person.profileMetrics?.length ? (
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
              {person.profileMetrics.map((metric, index) => (
                <div key={metric.id || index}>
                  <dd className="font-bold text-title">{metric.value}</dd>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          ) : null}
          {person.profileLinks?.length ? (
            <ul className="mt-6 space-y-2 border-t border-slate-200 pt-6">
              {person.profileLinks.map((link, index) => {
                const href = findSafeHref(link.url)
                return href ? (
                  <li key={link.id || index}>
                    <a className="text-sm font-bold text-primary hover:underline" href={href}>
                      {link.label}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          ) : null}
          {profileHref ? (
            <a
              className="mt-7 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-dark"
              href={profileHref}
            >
              <span>{detailedProfile?.title || 'View detailed profile'}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </aside>
      </div>
    </article>
  )
}
