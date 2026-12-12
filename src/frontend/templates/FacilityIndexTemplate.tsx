import PageHero from '@/frontend/components/PageHero'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import { FacilitiesExplorer } from '@/frontend/components/facilities/FacilitiesExplorer'
import type { FacilitiesPage, Facility } from '@/payload-types'

export function FacilityIndexTemplate({
  facilities,
  page,
}: {
  facilities: Facility[]
  page: FacilitiesPage
}) {
  const [title, ...accent] = page.heading.split(' ')
  return (
    <article className="min-h-screen bg-slate-50/50">
      <PageHero
        title={title}
        accentTitle={accent.join(' ')}
        description={page.introduction}
        heroImage={findSafeResourceUrl(page.legacyHeroImageUrl)}
        heroImageAlt={page.heroImageAlt}
      />
      {page.metrics?.length ? (
        <section aria-label="Facility overview" className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[92rem] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4">
            {page.metrics.map((metric, index) => (
              <div
                className={`py-4 sm:py-6 ${index % 2 ? 'pl-4 sm:pl-6' : 'border-r border-slate-200 pr-4'} ${index > 1 ? 'border-t border-slate-200 lg:border-t-0' : ''}`}
                key={metric.id || metric.label}
              >
                <p className="text-2xl font-bold text-title sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-muted sm:text-xs">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      <FacilitiesExplorer facilities={facilities} page={page} />
    </article>
  )
}
