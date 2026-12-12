import Link from 'next/link'

import { findSafeHref } from '@/frontend/data/urls'
import type { Document, PlacementYear } from '@/payload-types'

const documentHref = (document: Document) => findSafeHref(document.url || document.legacyUrl)

const statusLabel = (status: PlacementYear['placementStatus']): string =>
  status === 'ongoing' ? 'Ongoing' : 'Final'

export function PlacementTemplate({ placement }: { placement: PlacementYear }) {
  const documents = (placement.evidenceDocuments || []).filter(
    (item): item is Document => typeof item === 'object' && Boolean(documentHref(item)),
  )
  const statistics = [
    placement.offerCount != null ? [placement.offerCount, 'Recorded offers'] : undefined,
    placement.highestPackageLpa != null
      ? [`${placement.highestPackageLpa} LPA`, 'Highest package']
      : undefined,
    placement.medianPackageLpa != null
      ? [`${placement.medianPackageLpa} LPA`, 'Median package']
      : undefined,
    placement.averagePackageLpa != null
      ? [`${placement.averagePackageLpa} LPA`, 'Average package']
      : undefined,
  ].filter((item): item is [number | string, string] => item !== undefined)
  const hasEvidence = Boolean(documents.length || placement.legacyEvidence?.length)

  return (
    <article className="min-h-screen bg-white">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-24 -top-32 text-[16rem] font-black leading-none text-white/[0.035] sm:text-[24rem]">
          {String(placement.year).slice(-2)}
        </div>
        <div className="relative mx-auto max-w-[92rem] px-4 py-12 sm:px-6 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
          >
            <Link className="hover:text-white" href="/placements">
              Placements
            </Link>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              /
            </span>
            <span aria-current="page">{placement.year}</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
            {statusLabel(placement.placementStatus)} placement record
          </p>
          <h1 className="mt-4 text-5xl font-black leading-none tracking-tight sm:text-7xl lg:text-8xl">
            Batch of {placement.year}
          </h1>
          {placement.narrativeNotes ? (
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              {placement.narrativeNotes}
            </p>
          ) : null}
        </div>
      </header>

      {statistics.length ? (
        <section aria-label="Placement figures" className="border-b border-slate-200 bg-white">
          <dl className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {statistics.map(([value, label], index) => (
              <div
                className={`py-5 sm:py-7 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
                key={label}
              >
                <dd className="text-2xl font-bold tabular-nums text-title sm:text-3xl">{value}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(18rem,0.72fr)] lg:gap-16">
          <div>
            <section aria-labelledby="placement-statistics-heading" id="figures">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Recorded outcome
              </p>
              <h2
                className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                id="placement-statistics-heading"
              >
                Placement figures
              </h2>
              {statistics.length ? (
                <p className="mt-5 max-w-3xl text-base leading-8 text-body sm:text-lg">
                  These figures belong to the published {placement.year} placement record and retain
                  the meaning and qualifications supplied by its source.
                </p>
              ) : (
                <p className="mt-5 max-w-3xl text-base leading-8 text-body sm:text-lg">
                  No summary figures are currently published for this year. Use the official report
                  below for the available record.
                </p>
              )}
              {placement.statisticsAsOf ? (
                <p className="mt-5 text-sm font-semibold text-muted">
                  Statistics as of{' '}
                  <time dateTime={placement.statisticsAsOf}>
                    {new Date(placement.statisticsAsOf).toLocaleDateString('en-IN')}
                  </time>
                </p>
              ) : null}
              {placement.statisticsNote ? (
                <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm leading-6 text-blue-950">
                  <p className="font-bold">Source note</p>
                  <p className="mt-1">{placement.statisticsNote}</p>
                </div>
              ) : null}
            </section>
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Record details
            </p>
            <dl className="mt-5 space-y-5 text-sm">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Batch</dt>
                <dd className="mt-1 text-lg font-bold text-title">{placement.year}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                  Status
                </dt>
                <dd className="mt-1 text-lg font-bold text-title">
                  {statusLabel(placement.placementStatus)}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                  Reports
                </dt>
                <dd className="mt-1 text-lg font-bold text-title">
                  {documents.length + (placement.legacyEvidence?.length || 0)}
                </dd>
              </div>
            </dl>
            {hasEvidence ? (
              <a
                className="mt-6 inline-flex text-sm font-bold text-primary hover:underline"
                href="#reports"
              >
                View official records
              </a>
            ) : null}
          </aside>
        </div>

        {hasEvidence ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="reports">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Documents</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Official records</h2>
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
              {(placement.legacyEvidence || []).map((item, index) => {
                const href = findSafeHref(item.url)
                return href ? (
                  <li key={item.id || index}>
                    <a
                      className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                      href={href}
                    >
                      {item.label}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
