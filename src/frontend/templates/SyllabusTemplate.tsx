import { BookOpen, Download, FileText, Layers, LayoutTemplate } from 'lucide-react'

import PageHero from '@/frontend/components/PageHero'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import type { Document, Page } from '@/payload-types'

type SyllabusItem = {
  category: 'Departmental' | 'Foundation' | 'General'
  link: string
  name: string
}

const categoryForHeading = (
  heading: string | null | undefined,
  name = '',
): SyllabusItem['category'] => {
  if (heading === 'Departmental' || heading === 'Foundation' || heading === 'General')
    return heading
  if (/foundation|first year/i.test(heading || '') || /foundation|first year|common/i.test(name))
    return 'Foundation'
  if (/scheme|general|complete/i.test(heading || '') || /scheme|complete|general/i.test(name))
    return 'General'
  return 'Departmental'
}

const documentUrl = (document: Document | number): string | undefined =>
  typeof document === 'object' ? findSafeResourceUrl(document.url || document.legacyUrl) : undefined

const canonicalUrl = (value: string): string =>
  value.replace(/^https?:\/\/www\.msit\.in/i, 'https://msit.in').replace(/\/$/, '')

const syllabusItems = (page: Page): SyllabusItem[] =>
  [...(page.referencePresentation?.content || []), ...(page.content || [])]
    .flatMap((block) => {
      if (block.blockType !== 'document-list') return []
      const documents = (block.documents || []).flatMap((document) => {
        const link = documentUrl(document)
        if (!link) return []
        return [
          {
            category: categoryForHeading(
              block.heading,
              typeof document === 'object' ? document.title : '',
            ),
            link,
            name: typeof document === 'object' ? document.title : 'Syllabus document',
          },
        ]
      })
      const legacyDocuments = (block.legacyDocuments || []).flatMap((document) => {
        const link = findSafeResourceUrl(document.url)
        if (!link) return []
        return [
          {
            category: categoryForHeading(block.heading, document.label),
            link,
            name: document.label,
          },
        ]
      })
      return [...documents, ...legacyDocuments]
    })
    .filter(
      (item, index, items) =>
        items.findIndex((candidate) => canonicalUrl(candidate.link) === canonicalUrl(item.link)) ===
        index,
    )

const SyllabusCard = ({
  item,
  icon: Icon,
}: {
  item: { category: string; link: string; name: string }
  icon: typeof FileText
}) => (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    className="group bg-white rounded-xl p-6 border border-slate-200 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex items-start gap-5 hover:border-blue-200"
  >
    <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
      <Icon className="w-6 h-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
    </div>
    <div className="flex-grow">
      <h3 className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors leading-snug pr-4">
        {item.name}
      </h3>
      <div className="flex items-center mt-3 text-sm font-medium text-slate-500 group-hover:text-blue-600 transition-colors">
        <Download className="w-4 h-4 mr-1.5" /> Download PDF
      </div>
    </div>
  </a>
)

export function SyllabusTemplate({ page }: { page: Page }) {
  const syllabi = syllabusItems(page)
  const foundationSyllabi = syllabi.filter((s) => s.category === 'Foundation')
  const departmentalSyllabi = syllabi.filter((s) => s.category === 'Departmental')
  const generalSyllabi = syllabi.filter((s) => s.category === 'General')

  return (
    <article className="min-h-screen bg-white transition-colors duration-300">
      <PageHero
        title="Curriculum &"
        accentTitle="Official Syllabus"
        description={
          page.referencePresentation?.subtitle ||
          page.summary ||
          'Access detailed, up-to-date syllabi for all engineering branches at MSIT as prescribed by GGSIP University.'
        }
        breadcrumbs={[{ label: 'Academics' }, { label: 'Syllabus' }]}
      />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Departmental */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-4">
                <LayoutTemplate className="w-6 h-6 mr-3 text-blue-600" /> Departmental Syllabi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {departmentalSyllabi.map((item) => (
                  <SyllabusCard key={item.link} item={item} icon={FileText} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center border-b border-slate-200 pb-4">
                <Layers className="w-6 h-6 mr-3 text-emerald-600" /> First Year / Foundation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {foundationSyllabi.map((item) => (
                  <SyllabusCard key={item.link} item={item} icon={BookOpen} />
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: General / Schemes */}
          <div>
            <div className="bg-slate-900 rounded-2xl p-8 text-white sticky top-32 shadow-card shadow-slate-900/10 border border-transparent">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <FileText className="w-5 h-5 mr-3 text-blue-400" /> Comprehensive Schemes
              </h3>
              <div className="space-y-4">
                {generalSyllabi.map((item) => (
                  <a
                    key={item.link}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-slate-800 hover:bg-slate-700/80 p-5 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-all group"
                  >
                    <h4 className="font-semibold text-slate-200 group-hover:text-white mb-2 pr-2 leading-tight">
                      {item.name}
                    </h4>
                    <div className="text-xs font-semibold uppercase tracking-wider text-blue-400 flex items-center">
                      <Download className="w-3 h-3 mr-1" /> View Document
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-700">
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  The schemes define the credit requirements, subjects breakdown, and evaluation
                  criteria for the full 4-year B.Tech journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
