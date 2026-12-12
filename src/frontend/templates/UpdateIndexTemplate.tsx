import Link from 'next/link'
import type { PaginatedDocs } from 'payload'

import { CmsImage } from '@/frontend/components/CmsImage'
import { CollectionHero } from '@/frontend/components/CollectionHero'
import { Pagination } from '@/frontend/components/Pagination'
import type { Update } from '@/payload-types'

const date = (value?: null | string) =>
  value ? new Date(value).toLocaleDateString('en-IN', { dateStyle: 'long' }) : undefined

export function UpdateIndexTemplate({
  basePath,
  heading,
  result,
}: {
  basePath: string
  heading: string
  result: PaginatedDocs<Update>
}) {
  return (
    <article className="min-h-screen bg-surface">
      <CollectionHero
        eyebrow="Newsroom"
        summary="Institute news, notices, achievements and public announcements from the CMS."
        title={heading}
      />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[92rem] items-center justify-between px-4 py-5 sm:px-6">
          <p className="text-sm font-semibold text-muted">{result.totalDocs} published items</p>
          <p className="text-sm font-semibold text-muted">
            Page {result.page || 1} of {result.totalPages}
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        {result.docs.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {result.docs.map((update, index) => (
              <article
                className={`${index === 0 ? 'md:col-span-2' : ''} group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-card-hover`}
                key={update.id}
              >
                {update.thumbnail || update.legacyThumbnailUrl ? (
                  <CmsImage
                    alt=""
                    className={`${index === 0 ? 'h-72' : 'h-48'} w-full object-cover`}
                    legacyUrl={update.legacyThumbnailUrl}
                    media={update.thumbnail}
                  />
                ) : null}
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span>{update.referenceLabel || update.type}</span>
                    {update.publicationDate ? (
                      <time className="text-muted" dateTime={update.publicationDate}>
                        {date(update.publicationDate)}
                      </time>
                    ) : null}
                  </div>
                  <h2
                    className={`${index === 0 ? 'sm:text-3xl' : 'sm:text-2xl'} mt-3 text-xl font-bold leading-tight text-title group-hover:text-primary`}
                  >
                    <Link className="after:absolute after:inset-0" href={`/updates/${update.slug}`}>
                      {update.title}
                    </Link>
                  </h2>
                  {update.excerpt ? (
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-body">
                      {update.excerpt}
                    </p>
                  ) : null}
                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-primary">
                    Read article
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published items are currently available.
          </p>
        )}
        <div className="mt-10">
          <Pagination
            basePath={basePath}
            hasNextPage={result.hasNextPage}
            hasPrevPage={result.hasPrevPage}
            page={result.page || 1}
            totalPages={result.totalPages}
          />
        </div>
      </section>
    </article>
  )
}
