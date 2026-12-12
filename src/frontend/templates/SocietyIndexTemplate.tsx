import PageHero from '@/frontend/components/PageHero'
import { SocietyDirectory } from '@/frontend/components/societies/SocietyDirectory'
import type { ReferenceContent, Society } from '@/payload-types'

export function SocietyIndexTemplate({
  page,
  societies,
}: {
  page: ReferenceContent['societiesPage']
  societies: Society[]
}) {
  const description = page.introduction || undefined
  const heading = page.heading || 'Student societies'
  const [title, ...accentParts] = heading.split(' ')

  return (
    <article className="min-h-screen bg-slate-50 transition-colors duration-300">
      <PageHero
        title={title}
        accentTitle={accentParts.join(' ')}
        description={description}
        breadcrumbs={[{ label: 'Campus Life' }, { label: page.heading || 'Student Societies' }]}
        heroImage="/campus-hero.webp"
        heroImageAlt="Vibrant MSIT student societies and tech community"
      />
      <section className="py-8 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {societies.length ? (
            <SocietyDirectory societies={societies} metrics={page.metrics || []} />
          ) : (
            <p className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center text-slate-500">
              No published societies are currently available.
            </p>
          )}
        </div>
      </section>
    </article>
  )
}
