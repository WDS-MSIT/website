import {
  ArrowRight,
  Award,
  Building2,
  Download,
  Mail,
  Phone,
  TrendingUp,
  Users,
} from 'lucide-react'
import { CmsImage } from '@/frontend/components/CmsImage'
import { PlacementCommittee } from '@/frontend/components/placements/PlacementCommittee'
import { PlacementYearCard } from '@/frontend/components/placements/PlacementYearCard'
import { findSafeHref } from '@/frontend/data/urls'
import type { Person, PlacementYear, ReferenceContent } from '@/payload-types'

export function PlacementReferenceBody({
  page,
  years,
  people,
}: {
  page: ReferenceContent['placementsPage']
  years: PlacementYear[]
  people?: Person[]
}) {
  const metricColumns =
    page.metrics?.length === 2
      ? 'grid-cols-2'
      : page.metrics?.length === 3
        ? 'grid-cols-3'
        : page.metrics?.length === 4
          ? 'grid-cols-4'
          : 'grid-cols-2 sm:grid-cols-4'
  const reportHref = (year: PlacementYear) => {
    const populated = (year.evidenceDocuments || []).find(
      (document) =>
        typeof document === 'object' && Boolean(findSafeHref(document.url || document.legacyUrl)),
    )
    if (populated && typeof populated === 'object')
      return findSafeHref(populated.url || populated.legacyUrl)
    return (year.legacyEvidence || []).map((item) => findSafeHref(item.url)).find(Boolean)
  }

  return (
    <>
      {page.metrics?.length ? (
        <section className="relative z-10 -mt-6 sm:-mt-8 px-4 sm:px-6">
          <dl
            className={`max-w-7xl mx-auto bg-white rounded-2xl ring-1 ring-slate-200/80 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.35)] grid ${metricColumns} divide-x divide-slate-100 p-1 sm:p-2`}
          >
            {page.metrics.map((item) => (
              <div
                className="flex flex-col items-center justify-start sm:items-start text-center sm:text-left px-1 py-3 sm:px-6 sm:py-5"
                key={item.id || item.label}
              >
                <dd className="font-[Libre_Baskerville,serif] text-[13px] min-[400px]:text-base sm:text-2xl md:text-3xl font-bold text-primary tabular-nums leading-none whitespace-nowrap">
                  {item.value}
                </dd>
                <dt className="mt-1 sm:mt-2 text-[8.5px] sm:text-xs font-semibold uppercase tracking-wide sm:tracking-wider text-slate-600 leading-tight">
                  {item.label}
                </dt>
                {item.note ? (
                  <span className="hidden md:block mt-1 text-xs text-slate-500">{item.note}</span>
                ) : null}
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {page.recruiters?.length ? (
        <div className="bg-slate-50 border-b border-slate-200 py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center mb-5 sm:mb-10">
              <Building2
                className="w-6 h-6 sm:w-8 sm:h-8 text-primary mr-3 sm:mr-4 shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Industry Giants Scouting at MSIT
              </h2>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-5">
              {page.recruiters.map((company) => (
                <div
                  key={company.id || company.name}
                  className="bg-white p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200/90 shadow-sm flex flex-col items-center justify-between text-center group hover:border-primary/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[96px] sm:min-h-[145px]"
                >
                  <div className="h-10 sm:h-14 w-full flex items-center justify-center p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-slate-50/80">
                    <CmsImage
                      alt={`${company.name} logo`}
                      className="max-h-7 sm:max-h-10 max-w-[85%] sm:max-w-[120px] object-contain"
                      legacyUrl={company.legacyLogoUrl}
                    />
                  </div>
                  <div className="w-full pt-2">
                    <span className="text-[9px] sm:text-xs font-extrabold text-slate-800 uppercase tracking-wide sm:tracking-wider leading-tight block">
                      {company.name}
                    </span>
                    <div className="mt-0.5 sm:mt-1 text-[8px] sm:text-[10px] text-slate-500 font-bold tracking-wider sm:tracking-widest uppercase">
                      {company.category}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-20 flex flex-col lg:flex-row gap-10 lg:gap-16">
        <div className="flex-grow min-w-0 space-y-12 sm:space-y-16">
          {page.trainingPrograms?.length ? (
            <div>
              <div className="flex items-center mb-5 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-200">
                <TrendingUp
                  className="w-6 h-6 sm:w-8 sm:h-8 text-primary mr-3 sm:mr-4 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Training &amp; Grooming Programs
                </h2>
              </div>
              {page.trainingIntroduction ? (
                <p className="text-slate-600 mb-5 sm:mb-8 text-base sm:text-lg leading-relaxed">
                  {page.trainingIntroduction}
                </p>
              ) : null}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
                {page.trainingPrograms.map((item) => (
                  <div
                    key={item.id || item.title}
                    className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200/80 shadow-sm"
                  >
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-1.5 sm:mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {page.policies?.length ? (
            <div>
              <div className="flex items-center mb-5 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-200">
                <Award
                  className="w-6 h-6 sm:w-8 sm:h-8 text-primary mr-3 sm:mr-4 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Placement Policy &amp; Guidelines
                </h2>
              </div>
              <div className="bg-white p-5 sm:p-8 rounded-2xl border border-slate-200 space-y-5 sm:space-y-6">
                {page.policies.map((item, index) => (
                  <div className="flex gap-4" key={item.id || item.title}>
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
          {page.committeeMembers?.length || page.facultyCoordinators?.length ? (
            <div>
              <div className="flex items-center mb-5 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-200">
                <Users
                  className="w-6 h-6 sm:w-8 sm:h-8 text-primary mr-3 sm:mr-4 shrink-0"
                  aria-hidden="true"
                />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Placement Committee
                </h2>
              </div>
              <PlacementCommittee
                introduction={page.committeeIntroduction}
                people={people}
                members={page.committeeMembers || []}
                coordinators={page.facultyCoordinators || []}
              />
            </div>
          ) : null}
          <div>
            <div className="flex items-center mb-5 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-200">
              <Download
                className="w-6 h-6 sm:w-8 sm:h-8 text-primary mr-3 sm:mr-4 shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Official Placement Records
              </h2>
            </div>
            {page.recordsIntroduction ? (
              <p className="text-slate-600 mb-5 sm:mb-8 text-base sm:text-lg leading-relaxed">
                {page.recordsIntroduction}
              </p>
            ) : null}
            <div className="grid grid-cols-3 gap-2 sm:gap-6">
              {years.map((year) => {
                const href = reportHref(year)
                return (
                  <a
                    key={year.id}
                    href={href || `/placements/${year.year}`}
                    rel={href ? 'noreferrer noopener' : undefined}
                    target={href ? '_blank' : undefined}
                    className="group bg-white rounded-xl p-3 sm:p-6 border border-slate-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-[9px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-slate-500 mb-0.5 sm:mb-1">
                        Batch of
                      </div>
                      <div className="text-lg sm:text-2xl font-bold text-slate-800 group-hover:text-primary tabular-nums">
                        {year.year}
                      </div>
                    </div>
                    {href ? (
                      <Download
                        className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-slate-500 group-hover:text-primary"
                        aria-label={`Download ${year.year} placement record`}
                      />
                    ) : (
                      <ArrowRight
                        className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-slate-500 group-hover:text-primary"
                        aria-label={`View ${year.year} placement details`}
                      />
                    )}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <aside className="lg:w-80 shrink-0">
          <div className="bg-white rounded-2xl shadow-card border border-slate-200 p-5 sm:p-8 lg:sticky lg:top-40 space-y-8">
            <div className="hidden lg:block">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                <Building2 className="w-5 h-5 mr-3 text-primary" aria-hidden="true" />
                Top Recruiters
              </h3>
              <div className="flex flex-wrap gap-2">
                {(page.recruiters || []).map((company) => (
                  <span
                    key={company.id || company.name}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-md text-sm font-medium text-slate-600"
                  >
                    {company.name}
                  </span>
                ))}
              </div>
            </div>
            {page.contact ? (
              <div className="lg:pt-8 lg:border-t border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Training &amp; Placement Cell</h4>
                {page.contact.description ? (
                  <p className="text-sm text-slate-500 mb-4">{page.contact.description}</p>
                ) : null}
                <div className="flex flex-col space-y-2 px-1">
                  {page.contact.phone ? (
                    <a
                      href={`tel:${page.contact.phone}`}
                      className="text-sm font-semibold text-primary flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      {page.contact.phone}
                    </a>
                  ) : null}
                  {page.contact.email ? (
                    <a
                      href={`mailto:${page.contact.email}`}
                      className="text-sm font-semibold text-primary flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      {page.contact.email}
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      </div>
      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="mb-7 max-w-4xl border-b border-slate-200 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Archive</p>
          <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Year-wise outcomes</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {years.map((year) => (
            <PlacementYearCard key={year.id} placement={year} />
          ))}
        </div>
      </div>
    </>
  )
}
