import Link from 'next/link'

import { CollectionHero } from '@/frontend/components/CollectionHero'
import type { Committee } from '@/payload-types'

export function CommitteeIndexTemplate({
  committees,
  heading = 'Committees and statutory cells',
}: {
  committees: Committee[]
  heading?: string
}) {
  const memberCount = committees.reduce(
    (total, committee) => total + (committee.members?.length || 0),
    0,
  )
  const resourceCount = committees.reduce(
    (total, committee) => total + (committee.links?.length || 0),
    0,
  )
  return (
    <article className="min-h-screen bg-surface">
      <CollectionHero
        eyebrow="Governance and student welfare"
        summary="Published institute committees, statutory cells, their membership and public guidance."
        title={heading}
      />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[92rem] grid-cols-3 px-4 sm:px-6">
          {[
            [committees.length, 'Published bodies'],
            [memberCount, 'Listed members'],
            [resourceCount, 'Public resources'],
          ].map(([value, label], index) => (
            <div
              className={`py-5 ${index ? 'border-l border-slate-200 pl-4 sm:pl-8' : 'pr-4'}`}
              key={label}
            >
              <p className="text-2xl font-bold text-title sm:text-3xl">{value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        {committees.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {committees.map((committee) => (
              <article
                className="group relative flex min-h-64 flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                key={committee.id}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {committee.category || 'Institute committee'}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight text-title group-hover:text-primary">
                  <Link
                    className="after:absolute after:inset-0"
                    href={`/committees/${committee.slug}`}
                  >
                    {committee.name}
                  </Link>
                </h2>
                {committee.subtitle ? (
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-body">
                    {committee.subtitle}
                  </p>
                ) : null}
                <div className="mt-auto flex justify-between pt-8 text-xs font-bold uppercase tracking-wider text-muted">
                  <span>{committee.members?.length || 0} members</span>
                  <span className="text-primary">Open</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published committees are currently available.
          </p>
        )}
      </section>
    </article>
  )
}
