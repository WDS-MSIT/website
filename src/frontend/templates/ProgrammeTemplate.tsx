import Link from 'next/link'

import { CollectionHero } from '@/frontend/components/CollectionHero'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import { findSafeHref } from '@/frontend/data/urls'
import type { Document, Programme } from '@/payload-types'

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

const documentHref = (document: Document): string | undefined =>
  findSafeHref(document.url || document.legacyUrl)

const formatDate = (value: string): string =>
  new Intl.DateTimeFormat('en-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(
    new Date(value),
  )

const intakeTotal = (programme: Programme): number | undefined => {
  if (!programme.intakes?.length) return undefined

  const latestYear = programme.intakes
    .map((row) => row.academicYear)
    .filter((year): year is string => Boolean(year))
    .sort((left, right) => right.localeCompare(left))[0]
  const rows = latestYear
    ? programme.intakes.filter((row) => row.academicYear === latestYear)
    : programme.intakes.filter((row) => !row.academicYear)

  return rows.reduce((total, row) => total + row.seats, 0)
}

export function ProgrammeTemplate({ programme }: { programme: Programme }) {
  const department = typeof programme.department === 'object' ? programme.department : undefined
  const documents = (programme.documents || []).filter(
    (document): document is Document =>
      typeof document === 'object' && Boolean(documentHref(document)),
  )
  const seats = intakeTotal(programme)
  const hasOutcomes = Boolean(
    programme.educationalObjectives?.length ||
    programme.programmeOutcomes?.length ||
    programme.programmeSpecificOutcomes?.length,
  )
  const hasResources = Boolean(documents.length || programme.legacyResources?.length)

  return (
    <article className="min-h-screen bg-white">
      <CollectionHero
        eyebrow={programme.code}
        parentHref="/programmes"
        parentLabel="Programmes"
        summary={programme.cardDescription || undefined}
        title={programme.name}
      />

      <section aria-label="Programme overview" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [programme.degree, 'Degree'],
            [programme.durationYears ? `${programme.durationYears} years` : undefined, 'Duration'],
            [seats !== undefined ? `${seats} seats` : undefined, 'Current intake'],
            [department?.code || label(programme.level), department ? 'Department' : 'Level'],
          ]
            .filter((item): item is [string, string] => item[0] !== undefined)
            .map(([value, itemLabel], index) => (
              <div
                className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
                key={itemLabel}
              >
                <p className="text-lg font-bold leading-tight text-title sm:text-2xl">{value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                  {itemLabel}
                </p>
              </div>
            ))}
        </div>
      </section>

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div>
            {programme.description ? (
              <section aria-labelledby="programme-description-heading" id="overview">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Programme overview
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="programme-description-heading"
                >
                  About the programme
                </h2>
                <div className="mt-5 text-base leading-8 text-body sm:text-lg">
                  <RichTextContent data={programme.description} />
                </div>
              </section>
            ) : null}

            {programme.specializations?.length ? (
              <section
                aria-labelledby="programme-focus-heading"
                className="mt-12 sm:mt-16"
                id="focus-areas"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Areas of study
                </p>
                <h2 className="mt-3 text-3xl font-bold text-title" id="programme-focus-heading">
                  Focus areas
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {programme.specializations.map((specialization, index) => (
                    <li
                      className="rounded-2xl border border-slate-200 bg-surface px-5 py-4 text-sm font-semibold text-title"
                      key={specialization.id || index}
                    >
                      {specialization.label}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              On this page
            </p>
            <nav aria-label="Programme sections" className="mt-4">
              <ul className="space-y-1 text-sm font-semibold text-body">
                {programme.description ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#overview"
                    >
                      Overview
                    </a>
                  </li>
                ) : null}
                {programme.specializations?.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#focus-areas"
                    >
                      Focus areas
                    </a>
                  </li>
                ) : null}
                {programme.intakes?.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#intake"
                    >
                      Intake
                    </a>
                  </li>
                ) : null}
                {hasOutcomes ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#outcomes"
                    >
                      Outcomes
                    </a>
                  </li>
                ) : null}
                {hasResources ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#resources"
                    >
                      Resources
                    </a>
                  </li>
                ) : null}
                {programme.accreditations?.length ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#accreditation"
                    >
                      Accreditation
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
            {department ? (
              <div className="mt-7 border-t border-slate-200 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                  Offered by
                </p>
                <Link
                  className="mt-2 block font-bold text-title hover:text-primary"
                  href={`/departments/${department.slug}`}
                >
                  {department.name}
                </Link>
              </div>
            ) : null}
          </aside>
        </div>

        {programme.intakes?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="intake">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Admissions</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Intake</h2>
            <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                  <thead className="bg-slate-950 text-white">
                    <tr>
                      <th className="px-5 py-4 font-semibold" scope="col">
                        Academic year
                      </th>
                      <th className="px-5 py-4 font-semibold" scope="col">
                        Shift
                      </th>
                      <th className="px-5 py-4 font-semibold" scope="col">
                        Seats
                      </th>
                      <th className="px-5 py-4 font-semibold" scope="col">
                        Source note
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {programme.intakes.map((intake, index) => (
                      <tr key={intake.id || index}>
                        <td className="px-5 py-4 font-semibold text-title">
                          {intake.academicYear || 'Not specified'}
                        </td>
                        <td className="px-5 py-4 text-body">{label(intake.shift)}</td>
                        <td className="px-5 py-4 font-bold text-title">{intake.seats}</td>
                        <td className="max-w-xl px-5 py-4 text-muted">{intake.sourceNote || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        ) : null}

        {hasOutcomes ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="outcomes"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Academic framework
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Programme outcomes</h2>
            <div className="mt-7 space-y-4">
              {programme.educationalObjectives?.length ? (
                <details className="rounded-3xl border border-slate-200 bg-white p-6 open:shadow-card sm:p-8">
                  <summary className="cursor-pointer list-none text-xl font-bold text-title">
                    Educational objectives
                  </summary>
                  <dl className="mt-6 grid gap-4 md:grid-cols-2">
                    {programme.educationalObjectives.map((objective, index) => (
                      <div className="rounded-2xl bg-surface p-5" key={objective.id || index}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-primary">
                          {objective.code}
                        </dt>
                        <dd className="mt-3 text-sm leading-6 text-body">{objective.statement}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ) : null}
              {programme.programmeOutcomes?.length ? (
                <details className="rounded-3xl border border-slate-200 bg-white p-6 open:shadow-card sm:p-8">
                  <summary className="cursor-pointer list-none text-xl font-bold text-title">
                    Programme outcomes
                  </summary>
                  <dl className="mt-6 grid gap-4 md:grid-cols-2">
                    {programme.programmeOutcomes.map((outcome, index) => (
                      <div className="rounded-2xl bg-surface p-5" key={outcome.id || index}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-primary">
                          {outcome.code}
                          {outcome.title ? ` · ${outcome.title}` : ''}
                        </dt>
                        <dd className="mt-3 text-sm leading-6 text-body">{outcome.statement}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ) : null}
              {programme.programmeSpecificOutcomes?.length ? (
                <details className="rounded-3xl border border-slate-200 bg-white p-6 open:shadow-card sm:p-8">
                  <summary className="cursor-pointer list-none text-xl font-bold text-title">
                    Programme-specific outcomes
                  </summary>
                  <dl className="mt-6 grid gap-4 md:grid-cols-2">
                    {programme.programmeSpecificOutcomes.map((outcome, index) => (
                      <div className="rounded-2xl bg-surface p-5" key={outcome.id || index}>
                        <dt className="text-xs font-bold uppercase tracking-wider text-primary">
                          {outcome.code}
                        </dt>
                        <dd className="mt-3 text-sm leading-6 text-body">{outcome.statement}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ) : null}
            </div>
          </section>
        ) : null}

        {hasResources ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="resources"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Documents</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">
              Curriculum and resources
            </h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {documents.map((document) => (
                <li key={document.id}>
                  <a
                    className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                    href={documentHref(document)}
                  >
                    {document.title}
                  </a>
                </li>
              ))}
              {(programme.legacyResources || []).map((resource, index) => {
                const href = findSafeHref(resource.url)
                if (!href) return null

                return (
                  <li key={resource.id || index}>
                    <a
                      className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 transition hover:border-primary/30 hover:bg-white hover:shadow-card"
                      href={href}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                        {label(resource.type)}
                      </span>
                      <span className="mt-2 block font-bold text-title">{resource.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        ) : null}

        {programme.accreditations?.length ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="accreditation"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Quality</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Accreditation</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {programme.accreditations.map((accreditation, index) => (
                <article
                  className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8"
                  key={accreditation.id || index}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
                    {label(accreditation.accreditationStatus)}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold">{accreditation.accreditingBody}</h3>
                  {accreditation.validFrom || accreditation.validUntil ? (
                    <p className="mt-4 text-sm leading-6 text-slate-300">
                      Valid{' '}
                      {accreditation.validFrom ? `from ${formatDate(accreditation.validFrom)}` : ''}
                      {accreditation.validUntil
                        ? ` until ${formatDate(accreditation.validUntil)}`
                        : ''}
                    </p>
                  ) : null}
                  {accreditation.note ? (
                    <p className="mt-4 text-sm leading-6 text-slate-300">{accreditation.note}</p>
                  ) : null}
                  {accreditation.evidence?.length || accreditation.legacyEvidence?.length ? (
                    <ul className="mt-5 space-y-2 text-sm font-semibold text-blue-200">
                      {(accreditation.evidence || []).map((evidence) => {
                        if (typeof evidence !== 'object') return null
                        const href = documentHref(evidence)
                        return href ? (
                          <li key={evidence.id}>
                            <a className="hover:text-white hover:underline" href={href}>
                              {evidence.title}
                            </a>
                          </li>
                        ) : null
                      })}
                      {(accreditation.legacyEvidence || []).map((evidence, evidenceIndex) => {
                        const href = findSafeHref(evidence.url)
                        return href ? (
                          <li key={evidence.id || evidenceIndex}>
                            <a className="hover:text-white hover:underline" href={href}>
                              {evidence.label}
                            </a>
                          </li>
                        ) : null
                      })}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  )
}
