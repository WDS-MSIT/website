'use client'

import {
  BookOpen,
  Briefcase,
  Building2,
  Cpu,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Radio,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import { findSafeResourceUrl } from '@/frontend/data/urls'
import type { Page } from '@/payload-types'

type PublicationsCatalog = NonNullable<
  NonNullable<Page['referencePresentation']>['catalog']
>

const CATEGORIES = ['All', 'Newsletters', 'Magazines', 'College Level', 'Departmental'] as const

function IconRenderer({ iconName, className }: { iconName?: string | null; className?: string }) {
  switch (iconName) {
    case 'Building2':
      return <Building2 className={className} />
    case 'Globe':
      return <Globe className={className} />
    case 'Briefcase':
      return <Briefcase className={className} />
    case 'Sparkles':
      return <Sparkles className={className} />
    case 'Cpu':
      return <Cpu className={className} />
    case 'Radio':
      return <Radio className={className} />
    case 'FileText':
      return <FileText className={className} />
    default:
      return <BookOpen className={className} />
  }
}

export function NewslettersMagazines({ data }: { data?: PublicationsCatalog | null }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [sortBy, setSortBy] = useState<string>('Popular')

  const publications = useMemo(() => data?.publications || [], [data?.publications])
  const policyNotes = data?.policyNotes || []
  const previousIssues = data?.previousIssues || []

  const filteredPublications = useMemo(() => {
    let list = [...publications]

    if (selectedCategory !== 'All') {
      list = list.filter((pub) => {
        if (selectedCategory === 'Newsletters') return pub.type === 'Newsletter'
        if (selectedCategory === 'Magazines') return pub.type === 'Magazine'
        if (selectedCategory === 'College Level') return pub.category === 'College Level'
        if (selectedCategory === 'Departmental') return pub.category === 'Departmental'
        return true
      })
    }

    if (sortBy === 'Popular') {
      list.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    } else if (sortBy === 'A-Z') {
      list.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === 'Recently Added') {
      list.sort((a, b) => {
        const bTime = b.addedDate ? new Date(b.addedDate).getTime() : 0
        const aTime = a.addedDate ? new Date(a.addedDate).getTime() : 0
        return bTime - aTime
      })
    }

    return list
  }, [publications, selectedCategory, sortBy])

  const coverClass = (type: string) => (type === 'Magazine' ? 'bg-primary' : 'bg-slate-800')

  return (
    <div className="w-full text-slate-800">
      <section className="max-w-[92rem] mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Publication policy */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-sm space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Annual institutional &amp; departmental releases
          </h2>
          {data?.overview ? (
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
              {data.overview}
            </p>
          ) : null}
          {policyNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 pt-1">
              {policyNotes.map((note, index) => {
                const Icon = note.iconName === 'GraduationCap' ? GraduationCap : Building2
                return (
                  <div
                    key={note.id || `${note.title}-${index}`}
                    className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{note.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        {note.body}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}
        </div>

        <div className="space-y-10 sm:space-y-16">
          {/* Catalogue */}
          <div className="space-y-4 sm:space-y-8">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {selectedCategory === 'All' ? 'Publications' : selectedCategory}
              </h3>
              <span className="text-xs sm:text-sm text-slate-500 tabular-nums">
                {filteredPublications.length} titles
              </span>
            </div>

            {/* Filters & sort */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4 sm:pb-6 select-none">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-full border whitespace-nowrap transition-colors cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-primary border-primary text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-primary'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-semibold text-slate-500">Sort by</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                >
                  <option value="Popular">Popular</option>
                  <option value="A-Z">A–Z</option>
                  <option value="Recently Added">Recently added</option>
                </select>
              </label>
            </div>

            {filteredPublications.length === 0 ? (
              <div className="p-8 sm:p-12 text-center bg-slate-50 rounded-2xl border border-slate-200">
                <p className="text-sm text-slate-600">No publications in this category yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
                {filteredPublications.map((pub, index) => {
                  const href = findSafeResourceUrl(pub.url)
                  return (
                    <div
                      key={pub.id || pub.slugId || `${pub.title}-${index}`}
                      className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 shadow-sm flex gap-3 sm:gap-5 hover:border-primary/40 transition-colors"
                    >
                      <div
                        className={`w-20 sm:w-28 ${coverClass(pub.type)} rounded-xl p-2.5 sm:p-4 flex flex-col justify-between text-white shrink-0`}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-white/85">
                          {pub.type}
                        </span>
                        <IconRenderer
                          iconName={pub.iconName}
                          className="w-6 h-6 sm:w-8 sm:h-8 text-white/90"
                        />
                      </div>

                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm leading-snug">
                            {pub.title}
                          </h4>
                          <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md inline-block mt-1 mb-1.5 sm:mb-2">
                            {pub.department}
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3 mb-3 sm:mb-4">
                            {pub.description}
                          </p>
                        </div>
                        <div className="space-y-3 pt-2.5 sm:pt-3 border-t border-slate-200">
                          <div className="hidden sm:flex justify-between items-center text-[11px] font-semibold text-slate-500">
                            <span>{pub.frequency || 'Annual'}</span>
                            <span>{pub.category}</span>
                          </div>
                          {href ? (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full py-2 sm:py-2.5 rounded-xl text-xs font-bold transition-colors flex justify-center items-center gap-2 bg-primary hover:bg-primary/90 text-white"
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" /> Download PDF
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Archive of earlier issues */}
          {previousIssues.length > 0 ? (
            <section>
              <div className="space-y-3 sm:space-y-6">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Archived annual issues
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                  {previousIssues.map((issue, idx) => {
                    const href = findSafeResourceUrl(issue.url)
                    if (!href) return null
                    return (
                      <a
                        key={issue.id || `${issue.title}-${idx}`}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-slate-200 rounded-2xl hover:border-primary/40 transition-colors group"
                      >
                        <div
                          className={`w-10 h-13 sm:w-12 sm:h-16 ${
                            issue.title.includes('Newsletter') ? 'bg-slate-800' : 'bg-primary'
                          } rounded-md shrink-0 flex items-end p-1.5 text-white`}
                        >
                          <BookOpen className="w-4 h-4 opacity-80" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-primary transition-colors">
                            {issue.title}
                          </h4>
                          {issue.volume ? (
                            <span className="text-xs text-slate-500">{issue.volume}</span>
                          ) : null}
                        </div>
                        <Download
                          className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors shrink-0"
                          aria-label="Download PDF"
                        />
                      </a>
                    )
                  })}
                </div>
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </div>
  )
}
