import Link from 'next/link'

import { CmsImage } from '@/frontend/components/CmsImage'
import type { Event } from '@/payload-types'

const formatDate = (value: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(value))

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

export function EventCard({ event }: { event: Event }) {
  const image = event.gallery?.[0]
  const legacyImage = event.legacyImages?.[0]

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover">
      {image || legacyImage ? (
        <div className="aspect-[16/9] overflow-hidden bg-slate-100">
          <CmsImage
            alt={image?.caption || event.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            legacyUrl={legacyImage?.url}
            media={image?.image}
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
            {label(event.eventStatus)}
          </span>
          {event.deliveryMode !== 'unspecified' ? (
            <span className="text-muted">{label(event.deliveryMode)}</span>
          ) : null}
        </div>
        {event.startsAt ? (
          <time
            className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-primary"
            dateTime={event.startsAt}
          >
            {formatDate(event.startsAt)}
          </time>
        ) : (
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
            Date not recorded
          </p>
        )}
        <h2 className="mt-3 text-xl font-bold leading-tight text-title group-hover:text-primary sm:text-2xl">
          <Link className="after:absolute after:inset-0" href={`/events/${event.slug}`}>
            {event.title}
          </Link>
        </h2>
        {event.summary ? (
          <p className="mt-4 line-clamp-4 text-sm leading-6 text-body">{event.summary}</p>
        ) : null}
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 text-xs font-semibold text-muted">
          {event.venue ? <span>{event.venue}</span> : null}
          {event.departments?.length ? (
            <span>
              {event.departments.length}{' '}
              {event.departments.length === 1 ? 'department' : 'departments'}
            </span>
          ) : null}
          {event.societies?.length ? (
            <span>
              {event.societies.length} {event.societies.length === 1 ? 'society' : 'societies'}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  )
}
