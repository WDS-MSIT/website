import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import { findSafeHref } from '@/frontend/data/urls'
import type { Document, Event } from '@/payload-types'

const documentHref = (document: Document): string | undefined =>
  findSafeHref(document.url || document.legacyUrl)

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

const formatDate = (value: string, includeTime: boolean): string => {
  const options: Intl.DateTimeFormatOptions = includeTime
    ? { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Kolkata' }
    : { dateStyle: 'long', timeZone: 'Asia/Kolkata' }

  return new Intl.DateTimeFormat('en-IN', options).format(new Date(value))
}

export function EventTemplate({ event }: { event: Event }) {
  const reports = (event.reports || []).filter(
    (item): item is Document => typeof item === 'object' && Boolean(documentHref(item)),
  )
  const registrationUrl = findSafeHref(event.registrationUrl)
  const galleryCount = (event.gallery?.length || 0) + (event.legacyImages?.length || 0)
  const hasOrganisers = Boolean(
    event.departments?.length || event.societies?.length || event.organisers?.length,
  )
  const hasReports = Boolean(reports.length || event.legacyReports?.length)
  const date = event.startsAt ? formatDate(event.startsAt, !event.allDay) : undefined

  return (
    <article className="min-h-screen bg-white">
      <header className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative mx-auto max-w-[92rem] px-4 py-12 sm:px-6 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
          >
            <Link className="hover:text-white" href="/events">
              Events
            </Link>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              /
            </span>
            <span aria-current="page">{event.title}</span>
          </nav>
          <div className="max-w-5xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
              <span className="text-blue-300">{label(event.eventStatus)}</span>
              {date ? <time dateTime={event.startsAt || undefined}>{date}</time> : null}
            </div>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              {event.title}
            </h1>
            {event.summary ? (
              <p className="mt-5 line-clamp-5 max-w-4xl text-base leading-7 text-slate-300 sm:text-lg">
                {event.summary}
              </p>
            ) : null}
            {registrationUrl ? (
              <a
                className="mt-7 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-100"
                href={registrationUrl}
              >
                Official event page or registration
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <section aria-label="Event overview" className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [label(event.eventStatus), 'Status'],
            [date, 'Date'],
            [
              event.deliveryMode !== 'unspecified' ? label(event.deliveryMode) : undefined,
              'Delivery',
            ],
            [event.venue || undefined, 'Venue'],
          ]
            .filter((item): item is [string, string] => item[0] !== undefined)
            .map(([value, itemLabel], index) => (
              <div
                className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''} ${index === 1 ? 'lg:border-r lg:border-slate-200' : ''}`}
                key={itemLabel}
              >
                <p className="text-base font-bold leading-tight text-title sm:text-xl">{value}</p>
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
            {event.body ? (
              <section aria-labelledby="event-details-heading" id="details">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Event report
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="event-details-heading"
                >
                  Event details
                </h2>
                <div className="mt-5 text-base leading-8 text-body sm:text-lg">
                  <RichTextContent data={event.body} />
                </div>
              </section>
            ) : event.summary ? (
              <section aria-labelledby="event-summary-heading" id="details">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Event report
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="event-summary-heading"
                >
                  Summary
                </h2>
                <p className="mt-5 text-base leading-8 text-body sm:text-lg">{event.summary}</p>
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              On this page
            </p>
            <nav aria-label="Event sections" className="mt-4">
              <ul className="space-y-1 text-sm font-semibold text-body">
                {event.body || event.summary ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#details"
                    >
                      Event details
                    </a>
                  </li>
                ) : null}
                {hasOrganisers ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#organisers"
                    >
                      Organisers
                    </a>
                  </li>
                ) : null}
                {hasReports ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#reports"
                    >
                      Reports
                    </a>
                  </li>
                ) : null}
                {galleryCount ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#gallery"
                    >
                      Gallery
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
          </aside>
        </div>

        {hasOrganisers ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="organisers"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Ownership</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Organisers</h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {(event.departments || []).map((item) =>
                typeof item === 'object' ? (
                  <li key={`department-${item.id}`}>
                    <Link
                      className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                      href={`/departments/${item.slug}`}
                    >
                      <span className="block text-[10px] uppercase tracking-wider text-primary">
                        Department
                      </span>
                      <span className="mt-2 block">{item.name}</span>
                    </Link>
                  </li>
                ) : null,
              )}
              {(event.societies || []).map((item) =>
                typeof item === 'object' ? (
                  <li key={`society-${item.id}`}>
                    <Link
                      className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                      href={`/societies/${item.slug}`}
                    >
                      <span className="block text-[10px] uppercase tracking-wider text-primary">
                        Society
                      </span>
                      <span className="mt-2 block">{item.name}</span>
                    </Link>
                  </li>
                ) : null,
              )}
              {(event.organisers || []).map((item, index) => (
                <li
                  className="rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title"
                  key={item.id || index}
                >
                  <span className="block text-[10px] uppercase tracking-wider text-primary">
                    Organiser
                  </span>
                  <span className="mt-2 block">{item.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {hasReports ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="reports">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Documents</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Event reports</h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {reports.map((report) => (
                <li key={report.id}>
                  <a
                    className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                    href={documentHref(report)}
                  >
                    {report.title}
                  </a>
                </li>
              ))}
              {(event.legacyReports || []).map((report, index) => {
                const href = findSafeHref(report.url)
                return href ? (
                  <li key={report.id || index}>
                    <a
                      className="block h-full rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                      href={href}
                    >
                      {report.label}
                    </a>
                  </li>
                ) : null
              })}
            </ul>
          </section>
        ) : null}

        {galleryCount ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="gallery">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Media</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Gallery</h2>
            <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {(event.gallery || []).map((item, index) => (
                <li
                  className={`${index % 5 === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden rounded-2xl bg-slate-100`}
                  key={item.id || index}
                >
                  <figure className="h-full">
                    <CmsImage
                      alt={item.caption || event.title}
                      className="h-full min-h-44 w-full object-cover"
                      media={item.image}
                    />
                    {item.caption ? (
                      <figcaption className="p-3 text-xs text-muted">{item.caption}</figcaption>
                    ) : null}
                  </figure>
                </li>
              ))}
              {(event.legacyImages || []).map((item, index) => (
                <li
                  className={`${index % 5 === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden rounded-2xl bg-slate-100`}
                  key={item.id || index}
                >
                  <CmsImage
                    alt={`${event.title} image ${index + 1}`}
                    className="h-full min-h-44 w-full object-cover"
                    legacyUrl={item.url}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
