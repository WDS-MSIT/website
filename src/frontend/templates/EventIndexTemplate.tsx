import PageHero from '@/frontend/components/PageHero'
import { EventCard } from '@/frontend/components/events/EventCard'
import { EventsPortal } from '@/frontend/components/events/EventsPortal'
import { Pagination } from '@/frontend/components/Pagination'
import type { Event, ReferenceContent } from '@/payload-types'
import type { PaginatedDocs } from 'payload'

export function EventIndexTemplate({
  page,
  result,
}: {
  page: ReferenceContent['eventsPage']
  result: PaginatedDocs<Event>
}) {
  const datedCount = result.docs.filter((event) => event.startsAt).length
  const reportCount = result.docs.reduce(
    (total, event) => total + (event.reports?.length || 0) + (event.legacyReports?.length || 0),
    0,
  )
  const heading = page.heading || 'Events'
  const [heroTitle, ...heroAccentParts] = heading.split(' ')
  return (
    <article className="min-h-screen bg-surface">
      <PageHero
        title={heroTitle}
        accentTitle={heroAccentParts.join(' ')}
        description={page.introduction}
        breadcrumbs={[{ label: page.eyebrow }, { label: page.heading }]}
        heroImage="/campus-hero.webp"
        heroImageAlt="MSIT events and festivals"
      />
      {page.festivals?.length ? (
        <section className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
          <EventsPortal festivals={page.festivals} />
        </section>
      ) : null}
      <section aria-label="Event archive overview" className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [result.totalDocs, 'Published events'],
            [result.page || 1, `Current page of ${result.totalPages}`],
            [datedCount, 'Dated on this page'],
            [reportCount, 'Reports on this page'],
          ].map(([value, label], index) => (
            <div
              className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
              key={String(label)}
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
        <div className="mb-7 border-b border-slate-200 pb-5 sm:flex sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Archive</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Institute events</h2>
          </div>
          <p className="mt-3 text-sm font-semibold text-muted sm:mt-0">
            Page {result.page || 1} of {result.totalPages}
          </p>
        </div>
        {result.docs.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {result.docs.map((event) => (
              <EventCard event={event} key={event.id} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published events are currently available.
          </p>
        )}
        <div className="mt-10 sm:mt-14">
          <Pagination
            basePath="/events"
            hasNextPage={result.hasNextPage}
            hasPrevPage={result.hasPrevPage}
            page={result.page || 1}
            totalPages={result.totalPages}
          />
        </div>
      </div>
    </article>
  )
}
