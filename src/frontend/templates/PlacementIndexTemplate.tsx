import { findSafeResourceUrl } from '@/frontend/data/urls'
import PageHero from '@/frontend/components/PageHero'
import { PlacementReferenceBody } from '@/frontend/components/placements/PlacementReferenceBody'
import type { Person, PlacementYear, ReferenceContent } from '@/payload-types'

export function PlacementIndexTemplate({
  page,
  years,
  people,
}: {
  page: ReferenceContent['placementsPage']
  years: PlacementYear[]
  people?: Person[]
}) {
  const referenceHeading = /^stellar placement records (?:and|&) success$/i.test(page.heading)
  return (
    <article className="min-h-screen bg-slate-50 transition-colors duration-300">
      <PageHero
        title={referenceHeading ? 'Stellar Placement' : page.heading}
        accentTitle={referenceHeading ? 'Records & Success' : undefined}
        description={page.introduction}
        breadcrumbs={[{ label: page.eyebrow }, { label: page.heading }]}
        heroImage={findSafeResourceUrl(page.legacyHeroImageUrl) || '/campus/conference-room.jpg'}
        heroImageAlt="MSIT conference room used for placement interviews and pre-placement talks"
      />
      <PlacementReferenceBody page={page} years={years} people={people} />
    </article>
  )
}
