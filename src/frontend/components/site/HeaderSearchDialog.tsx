'use client'

/* eslint-disable @next/next/no-img-element */
import { ChevronRight, Search, TrendingUp, X, User, Hash, Bell, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { NavLink } from '@/frontend/data/site-navigation'
import type { SiteSearchAnswer, SiteSearchResult } from '@/frontend/data/site-search'

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeZone: 'Asia/Kolkata',
})
const updateKinds = new Set(['news', 'notice', 'achievement', 'Event'])
const suggestions = (links: NavLink[]) => links.filter((link) => !link.external).slice(0, 6)

export function HeaderSearchDialog({
  open,
  onClose,
  quickLinks,
}: {
  open: boolean
  onClose: () => void
  quickLinks: NavLink[]
}) {
  if (!open) return null
  return <HeaderSearchDialogInner onClose={onClose} quickLinks={quickLinks} />
}

function HeaderSearchDialogInner({
  onClose,
  quickLinks,
}: {
  onClose: () => void
  quickLinks: NavLink[]
}) {
  const [query, setQuery] = useState('')
  const [fetchedResults, setFetchedResults] = useState<SiteSearchResult[]>([])
  const [fetchedAnswers, setFetchedAnswers] = useState<SiteSearchAnswer[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const trimmedQuery = query.trim()
  const hasActiveQuery = trimmedQuery.length >= 2

  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  useEffect(() => {
    if (!hasActiveQuery) return
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setLoading(true)
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(trimmedQuery)}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Search failed')
        const data = (await response.json()) as {
          answers?: SiteSearchAnswer[]
          results?: SiteSearchResult[]
        }
        if (!controller.signal.aborted) {
          setFetchedResults(data.results || [])
          setFetchedAnswers(data.answers || [])
        }
      } catch {
        if (!controller.signal.aborted) {
          setFetchedResults([])
          setFetchedAnswers([])
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 180)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [hasActiveQuery, trimmedQuery])

  const results = hasActiveQuery ? fetchedResults : []
  const answers = hasActiveQuery ? fetchedAnswers : []
  const chips = suggestions(quickLinks)
  const people = results.filter((item) => item.kind === 'Person')
  const updates = results.filter((item) => updateKinds.has(item.kind))
  const pages = results.filter((item) => item.kind !== 'Person' && !updateKinds.has(item.kind))

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/60 px-4 pt-16 backdrop-blur-md animate-fade-in sm:pt-24"
      onClick={onClose}
    >
      <div
        aria-labelledby="header-search-title"
        aria-modal="true"
        className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-2xl sm:rounded-[2.5rem]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <h2 className="sr-only" id="header-search-title">
          Search the MSIT website
        </h2>
        <div className="relative z-10 flex items-center gap-4 border-b border-slate-100 bg-white p-5 sm:p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50/80 text-primary">
            <Search aria-hidden="true" className="h-5 w-5" />
          </div>
          <label className="sr-only" htmlFor="header-search-dialog-query">
            Search website
          </label>
          <input
            autoFocus
            className="w-full bg-transparent text-lg font-normal text-slate-900 outline-none placeholder:text-slate-400 sm:text-xl"
            id="header-search-dialog-query"
            maxLength={120}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the website..."
            ref={inputRef}
            type="search"
            value={query}
          />
          {query ? (
            <button
              aria-label="Clear query"
              className="shrink-0 rounded-full p-1 text-slate-400 hover:text-slate-600"
              onClick={() => setQuery('')}
              type="button"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          ) : null}
          <button
            aria-label="Close search modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all hover:bg-slate-200 hover:text-slate-800"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        {chips.length ? (
          <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-slate-50/60 px-6 py-3 text-xs font-semibold">
            <span className="mr-1 shrink-0 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Quick links
            </span>
            {chips.map((link) => (
              <button
                className="shrink-0 whitespace-nowrap rounded-full border border-slate-200/80 bg-white px-3 py-1.5 text-slate-700 shadow-2xs transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:text-primary"
                key={`${link.label}-${link.href}`}
                onClick={() => setQuery(link.label)}
                type="button"
              >
                {link.label}
              </button>
            ))}
          </div>
        ) : null}
        <div className="max-h-[60vh] overflow-y-auto p-5 sm:p-6">
          {!query.trim() ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1 mb-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <TrendingUp size={14} className="text-blue-500" /> Quick Access
                </h4>
                <span className="text-[11px] font-bold text-slate-400">Popular Portals</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {chips.slice(0, 4).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200/70 hover:border-blue-300 hover:shadow-card hover:bg-blue-50/30 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${'bg-blue-50'} group-hover:scale-105 transition-transform shrink-0 shadow-2xs`}
                      >
                        <Search className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-850 group-hover:text-primary transition-colors truncate">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-400 font-medium truncate">
                          {item.href}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      size={16}
                      className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0 ml-2"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="py-12 text-center text-sm text-slate-400">Searching…</div>
          ) : results.length || answers.length ? (
            <div className="space-y-6">
              {answers.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 mb-3 px-1 text-xs font-bold uppercase tracking-widest text-blue-600">
                    <MessageSquare size={14} className="text-blue-500" /> Quick Answer
                  </h4>
                  {answers.map((answer, index) => (
                    <div
                      className="mb-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 p-5"
                      key={`${answer.question}-${index}`}
                    >
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-blue-950">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        {answer.question}
                      </p>
                      <p className="text-sm font-normal leading-relaxed text-slate-700">
                        {answer.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {people.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3 px-1">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <User size={14} className="text-slate-400" /> People
                    </h4>
                    <span className="text-[11px] font-bold text-primary bg-blue-50 px-2 py-0.5 rounded-md">
                      {people.length} found
                    </span>
                  </div>
                  <div className="space-y-2">
                    {people.map((f) => (
                      <Link
                        key={f.href}
                        href={f.href}
                        onClick={onClose}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-card transition-all duration-300 group"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 group-hover:border-primary/40 transition-colors">
                            <img
                              src={f.image || '/faculty/staff-avatar.webp'}
                              alt={f.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors leading-tight mb-0.5">
                              {f.title}
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {f.description} •{' '}
                              <span className="font-bold text-primary/80">{f.department}</span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight
                          size={16}
                          className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Page Results */}
              {pages.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3 px-1">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Hash size={14} className="text-slate-400" /> Pages & Navigation
                    </h4>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {pages.length} {pages.length === 1 ? 'match' : 'matches'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pages.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        onClick={onClose}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-card text-slate-700 hover:text-primary transition-all duration-300 group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-blue-100 group-hover:text-primary transition-colors shrink-0">
                            <Hash size={14} />
                          </div>
                          <span className="text-sm font-bold truncate">{p.title}</span>
                        </div>
                        <ChevronRight
                          size={14}
                          className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Categorized Events & Notices Results */}
              {updates && updates.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-3 px-1">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                      <Bell size={14} className="text-amber-500" /> Notices, News & Updates
                    </h4>
                    <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                      {updates.length} found
                    </span>
                  </div>
                  <div className="space-y-2">
                    {updates.map((ev) => (
                      <Link
                        key={ev.href}
                        href={ev.href}
                        onClick={onClose}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-card transition-all duration-300 group"
                      >
                        <div className="min-w-0 pr-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-700">
                              {ev.kind}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">
                              {ev.date && dateFormat.format(new Date(ev.date))}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                            {ev.title}
                          </div>
                        </div>
                        <ChevronRight
                          size={16}
                          className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center text-sm text-slate-400">
              <Search className="mx-auto mb-3 h-12 w-12 text-slate-300" />
              No published content matched this search.
            </div>
          )}
        </div>
        <div className="flex items-center justify-end border-t border-slate-100 bg-slate-50/80 px-6 py-4 text-xs text-slate-500">
          <Link
            className="flex items-center gap-1 font-bold text-primary hover:underline"
            href="/sitemap"
            onClick={onClose}
          >
            Browse full sitemap <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
