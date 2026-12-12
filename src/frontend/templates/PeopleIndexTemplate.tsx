import { PeopleDirectory } from '@/frontend/components/people/PeopleDirectory'
import { DirectoryMetrics } from '@/frontend/components/people/DirectoryMetrics'
import PageHero from '@/frontend/components/PageHero'
import type { PeopleDirectoryPage, Person } from '@/payload-types'

export function PeopleIndexTemplate({
  page,
  people,
}: {
  page: PeopleDirectoryPage
  people: Person[]
}) {
  return (
    <article className="min-h-screen bg-surface">
      <PageHero
        accentTitle={
          page.heading.includes('&')
            ? page.heading.slice(page.heading.indexOf('&') + 1).trim()
            : undefined
        }
        description={page.introduction}
        heroImage={
          typeof page.heroImage === 'object'
            ? page.heroImage?.url || page.legacyHeroImageUrl || undefined
            : page.legacyHeroImageUrl || undefined
        }
        heroImageAlt={page.heroImageAlt}
        title={
          page.heading.includes('&')
            ? page.heading.slice(0, page.heading.indexOf('&')).trim()
            : page.heading
        }
      />
      <DirectoryMetrics metrics={page.metrics} people={people} />
      <PeopleDirectory people={people} />
    </article>
  )
}
