import { BookOpen, Layers } from 'lucide-react'

import PageHero from '@/frontend/components/PageHero'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import type { Page } from '@/payload-types'

type TimetableLink = {
  label: string
  detail?: string | null
  url: string
  actionText?: string | null
  id?: string | null
}

const isTimetableHref = (href: string) => /timetable|time.?table|\.pdf($|[?#])/i.test(href)

export function TimetableTemplate({ page }: { page: Page }) {
  const reference = page.referencePresentation
  const referenceResources: TimetableLink[] = (reference?.bulletPoints || []).flatMap((point) => {
    const href = findSafeResourceUrl(point.url)
    return href && isTimetableHref(href)
      ? [
          {
            label: point.label,
            detail: point.detail || null,
            url: href,
            actionText: point.actionText || null,
            id: point.id || null,
          },
        ]
      : []
  })
  const legacyResources: TimetableLink[] = (page.content || []).flatMap((block) => {
    if (block.blockType !== 'document-list') return []
    const uploaded = (block.documents || []).flatMap((document) => {
      if (typeof document === 'number') return []
      const href = findSafeResourceUrl(document.url || document.legacyUrl)
      return href
        ? [
            {
              label: document.title,
              detail: document.description || null,
              url: href,
              actionText: null,
              id: String(document.id),
            },
          ]
        : []
    })
    const legacy = (block.legacyDocuments || []).flatMap((document) => {
      const href = findSafeResourceUrl(document.url)
      return href
        ? [
            {
              label: document.label,
              detail: null,
              url: href,
              actionText: null,
              id: document.id || null,
            },
          ]
        : []
    })
    return [...uploaded, ...legacy]
  })
  const timetableResources = referenceResources.length ? referenceResources : legacyResources
  const timetables = timetableResources.map((resource, index) => ({
    title: resource.label,
    detail: resource.detail,
    link: resource.url,
    action: resource.actionText || 'View PDF',
    Icon: index === 0 ? BookOpen : Layers,
  }))
  return (
    <article className="min-h-screen bg-white transition-colors duration-300">
      <PageHero
        title="Academic"
        accentTitle={page.title === 'Timetable' ? 'Time Table' : page.title}
        description={
          reference?.subtitle ||
          page.summary ||
          'View and download the latest department-wise class and laboratory schedules for the current academic semester at MSIT.'
        }
        breadcrumbs={[{ label: 'Academics' }, { label: 'Time Table' }]}
        heroImage={
          findSafeResourceUrl(reference?.legacyHeroImageUrl) || '/campus/students-coding-lab.jpg'
        }
        heroImageAlt={reference?.heroImageAlt || 'MSIT students working on laptops in a campus lab'}
      />

      <div className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
          Current semester time tables
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {timetables.map(({ title, detail, link, action, Icon }) => (
            <a
              key={link}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-6 p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{detail}</p>
                </div>
              </div>
              <span className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white font-bold rounded-xl text-sm self-start">
                {action}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-12 p-5 bg-slate-50 border border-slate-200 rounded-2xl">
          <p className="text-slate-600 text-sm m-0">
            <strong className="text-slate-900">Note:</strong> Department-wise timetables are updated
            at the start of every semester.
          </p>
        </div>
      </div>
    </article>
  )
}
