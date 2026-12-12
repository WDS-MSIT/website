import { CollectionHero } from '@/frontend/components/CollectionHero'
import { PersonCard } from '@/frontend/components/people/PersonCard'
import type { Person } from '@/payload-types'

export function PeopleCategoryTemplate({ heading, people }: { heading: string; people: Person[] }) {
  return (
    <article className="min-h-screen bg-surface">
      <CollectionHero parentHref="/people" parentLabel="People" title={heading} />
      <section className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-14">
        {people.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {people.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-muted">
            No published people are currently available in this category.
          </p>
        )}
      </section>
    </article>
  )
}
