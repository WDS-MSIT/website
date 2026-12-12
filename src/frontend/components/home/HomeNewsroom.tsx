'use client'
/* eslint-disable @next/next/no-img-element */
// NOTE: CMS images can use legacy external hosts.
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react'
import type { HomeStory } from '@/frontend/data/home-stories'
import type { SiteAnnouncement } from '@/frontend/data/site-navigation'
import { Announcements } from './Announcements'

const CATEGORY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News' },
  { id: 'events', label: 'Events' },
  { id: 'stories', label: 'Stories' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'placements', label: 'Placements' },
  { id: 'notices', label: 'Notices' },
  { id: 'research', label: 'Research' },
]

export function HomeNewsroom({
  stories,
  heading,
  introduction,
  announcements,
}: {
  stories: HomeStory[]
  heading: string
  introduction?: string | null
  announcements: SiteAnnouncement[]
}) {
  const [activeNewsTab, selectTab] = useState('all')
  const [searchQuery, changeQuery] = useState('')
  const [showAllNews, setShowAllNews] = useState(false)
  function setActiveNewsTab(tab: string) {
    selectTab(tab)
    setShowAllNews(false)
  }
  function setSearchQuery(query: string) {
    changeQuery(query)
    setShowAllNews(false)
  }
  const query = searchQuery.trim().toLowerCase()
  const searchedEvents = stories.filter(
    (item) =>
      (activeNewsTab === 'all' || item.category === activeNewsTab) &&
      [item.title, item.summary, item.label, item.category, item.date].some((value) =>
        value.toLowerCase().includes(query),
      ),
  )
  const past = searchedEvents.filter((item) => !item.upcoming)
  const upcoming = searchedEvents.filter((item) => item.upcoming).sort((a, b) => a.time - b.time)
  const heroStory = past[0] || upcoming[0]
  const gridStories = [...upcoming, ...past].filter((item) => item !== heroStory)
  const displayedGridStories = showAllNews ? gridStories : gridStories.slice(0, 4)
  return (
    <section
      id="news"
      className="py-24 bg-slate-50 border-t border-slate-200/60 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        <div className="lg:col-span-2 min-w-0">
          {/* Header with Title, Subtitle, and Interactive Search Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-slate-900 tracking-tight leading-tight">
                {heading.endsWith('and Stories') ? (
                  <>
                    {heading.slice(0, -11)}{' '}
                    <span className="italic font-normal text-slate-700">{heading.slice(-11)}</span>
                  </>
                ) : (
                  heading
                )}
              </h2>
              <p className="text-slate-500 text-sm md:text-base mt-2 font-medium">{introduction}</p>
            </div>

            {/* Search Input Bar with functional Search Button */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
              }}
              className="relative shrink-0 w-full sm:w-80"
            >
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories, academics, notices..."
                className="w-full pl-9 pr-24 py-2.5 bg-white rounded-full text-xs font-semibold text-slate-800 placeholder-slate-400 border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-sm"
                aria-label="Search stories and notices"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-16 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  aria-label="Clear query"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3.5 py-1 bg-slate-900 hover:bg-blue-600 text-white rounded-full text-[11px] font-bold transition-all shadow-xs cursor-pointer active:scale-95"
                aria-label="Submit search"
              >
                Search
              </button>
            </form>
          </div>

          {/* Category Filter Pills (Full horizontal scrollable bar) */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-xs mb-8 overflow-x-auto scrollbar-none">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                aria-pressed={activeNewsTab === tab.id}
                onClick={() => setActiveNewsTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 whitespace-nowrap active:scale-95 cursor-pointer ${
                  activeNewsTab === tab.id
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active search filter feedback badge */}
          {searchQuery && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-blue-50 rounded-xl border border-blue-100 text-xs">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Search className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  Showing results for{' '}
                  <strong className="text-slate-900">&quot;{searchQuery}&quot;</strong> (
                  {searchedEvents.length} found)
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href={`/search?q=${encodeURIComponent(searchQuery)}`}
                  className="text-blue-600 hover:underline font-bold flex items-center gap-1"
                >
                  <span>Search all MSIT pages for &quot;{searchQuery}&quot;</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-slate-500 hover:text-slate-800 font-semibold underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {searchedEvents.length === 0 ? (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-slate-800 font-bold text-lg mb-1">
                No stories match your filter or search query
                {searchQuery ? ` for "${searchQuery}"` : ''}
              </h3>
              <p className="text-slate-500 text-xs max-w-md mx-auto mb-6">
                We couldn&apos;t find matching articles under this category. You can search the
                entire MSIT website across all departments, courses, faculty, and notices.
              </p>
              <div className="flex flex-wrap justify-center items-center gap-3">
                {searchQuery && (
                  <Link
                    href={`/search?q=${encodeURIComponent(searchQuery)}`}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                  >
                    <span>Search Entire Website for &quot;{searchQuery}&quot;</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                <button
                  onClick={() => {
                    setActiveNewsTab('all')
                    setSearchQuery('')
                  }}
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">
                  Or browse:
                </span>
                {['Academics', 'Admissions', 'Placements', 'Notices', 'Research'].map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setActiveNewsTab(c.toLowerCase())
                      setSearchQuery('')
                    }}
                    className="px-3 py-1 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-full text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* FEATURED STORY */}
              {heroStory && (
                <Link
                  href={heroStory.href}
                  className="group grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg overflow-hidden transition-shadow"
                >
                  <div className="relative h-56 md:h-full md:min-h-[17rem] bg-slate-100 overflow-hidden">
                    <img
                      src={heroStory.image}
                      alt={heroStory.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        if (!e.currentTarget.src.endsWith('/campus/main-academic-building.webp'))
                          e.currentTarget.src = '/campus/main-academic-building.webp'
                      }}
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border bg-primary/5 text-primary border-primary/20">
                        {heroStory.label}
                      </span>
                      {heroStory.upcoming && (
                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                          Upcoming
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight group-hover:text-primary transition-colors">
                      {heroStory.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {heroStory.summary}
                    </p>
                    <div className="mt-auto pt-3 flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <span>
                        {heroStory.date} · {heroStory.readTime}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-primary group-hover:text-white text-slate-500 flex items-center justify-center transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* DATED LIST */}
              {displayedGridStories.length > 0 && (
                <ul className="mt-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm divide-y divide-slate-100 px-4 sm:px-5">
                  {displayedGridStories.map((item) => {
                    const [month, day] = (item.date || '').replace(',', '').split(' ')
                    const upcoming = item.upcoming
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          className="group grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 py-4"
                        >
                          <span
                            className={`rounded-xl border text-center py-1.5 leading-tight ${upcoming ? 'border-primary bg-primary text-white' : 'border-slate-200 text-slate-900'}`}
                          >
                            <span className="block text-lg font-bold">{day}</span>
                            <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70">
                              {month}
                            </span>
                          </span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2 mb-1">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border bg-primary/5 text-primary border-primary/20">
                                {item.label}
                              </span>
                              {upcoming && (
                                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                  Upcoming
                                </span>
                              )}
                            </span>
                            <span className="block text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                              {item.title}
                            </span>
                            <span className="block mt-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                              {(item.date || '').split(', ')[1]} · {item.readTime}
                            </span>
                          </span>
                          <ArrowRight className="hidden sm:block w-4 h-4 text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}

              {/* SHOW MORE / SHOW LESS */}
              {gridStories.length > 4 && (
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllNews((v) => !v)}
                    aria-expanded={showAllNews}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-700 bg-white border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
                  >
                    {showAllNews ? 'Show less' : `Show ${gridStories.length - 4} more`}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${showAllNews ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <Announcements announcements={announcements} />
      </div>
    </section>
  )
}
