import Link from 'next/link'

import { findSafeHref } from '@/frontend/data/urls'

export type KeyFigureItem = {
  value: string
  label: string
  url?: string | null
  link?: string | null
  description?: string | null
  note?: string | null
  id?: string | null
}

type KeyFiguresStripProps = {
  items?: KeyFigureItem[] | null
  className?: string
}

const columnClass = (count: number): string => {
  switch (count) {
    case 2:
      return 'grid-cols-2'
    case 3:
      return 'grid-cols-3'
    case 4:
      return 'grid-cols-4'
    default:
      return 'grid-cols-2 sm:grid-cols-4'
  }
}

const renderCoverLink = (target: string, ariaLabel: string) => {
  const coverClass =
    'absolute inset-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary/40'

  if (target.startsWith('/') || target.startsWith('#')) {
    return <Link href={target} className={coverClass} aria-label={ariaLabel} />
  }

  if (/^https?:/i.test(target)) {
    return (
      <a
        href={target}
        target="_blank"
        rel="noopener noreferrer"
        className={coverClass}
        aria-label={ariaLabel}
      />
    )
  }

  return <a href={target} className={coverClass} aria-label={ariaLabel} />
}

// Slim white strip of key figures sitting over the bottom edge of the page hero.
export function KeyFiguresStrip({ items, className = 'max-w-7xl' }: KeyFiguresStripProps) {
  if (!items || items.length === 0) return null

  const cellClass =
    'flex flex-col items-center justify-start sm:items-start text-center sm:text-left px-1 py-3 sm:px-6 sm:py-5'

  return (
    <div className="relative z-20 -mt-6 sm:-mt-8 px-4 sm:px-6">
      <dl
        className={`${className} mx-auto bg-white rounded-2xl ring-1 ring-slate-200/80 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.35)] grid ${columnClass(items.length)} divide-x divide-slate-100 p-1 sm:p-2`}
      >
        {items.map((item, index) => {
          const note = item.description || item.note
          const target = findSafeHref(item.url || item.link)
          const key = item.id || `${item.label}-${index}`

          const body = (
            <>
              <dd className="font-[Libre_Baskerville,serif] text-[13px] min-[400px]:text-base sm:text-2xl md:text-3xl font-bold text-primary tabular-nums leading-none whitespace-nowrap">
                {item.value}
              </dd>
              <dt className="mt-1 sm:mt-2 text-[8.5px] sm:text-xs font-semibold uppercase tracking-wide sm:tracking-wider text-slate-600 leading-tight">
                {item.label}
              </dt>
              {note ? (
                <span className="hidden md:block mt-1 text-xs text-slate-500">{note}</span>
              ) : null}
            </>
          )

          if (!target) {
            return (
              <div key={key} className={cellClass}>
                {body}
              </div>
            )
          }

          // dt/dd stay direct children of the cell, so the overlay link covers the card instead of wrapping it.
          return (
            <div key={key} className={`${cellClass} relative rounded-xl hover:bg-surface transition-colors`}>
              {body}
              {renderCoverLink(target, `${item.value} ${item.label}`)}
            </div>
          )
        })}
      </dl>
    </div>
  )
}

export default KeyFiguresStrip
