'use client'

import {
  Beaker,
  Book,
  Camera,
  ChevronLeft,
  ChevronRight,
  Filter,
  Layers,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

import { CmsImage } from '@/frontend/components/CmsImage'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import type { FacilitiesPage, Facility } from '@/payload-types'

type MainTab = 'labs' | 'library' | 'mous'

const labelForType = (value: Facility['type']) =>
  value
    ? value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())
    : 'Facility'
const departmentFor = (facility: Facility) =>
  facility.department && typeof facility.department === 'object' ? facility.department : undefined

export function FacilitiesExplorer({
  facilities,
  page,
}: {
  facilities: Facility[]
  page: FacilitiesPage
}) {
  const [tab, setTab] = useState<MainTab>('labs')
  const [department, setDepartment] = useState('all')
  const [query, setQuery] = useState('')
  const [mouFilter, setMouFilter] = useState<'all' | 'active' | 'in-process'>('all')
  const [selectedLab, setSelectedLab] = useState<Facility | null>(null)
  const [labImageIndex, setLabImageIndex] = useState(0)

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const value = new URLSearchParams(window.location.search).get('tab')
      if (value === 'library' || value === 'mous') setTab(value)
    })
    const onPopState = () => {
      const next = new URLSearchParams(window.location.search).get('tab')
      setTab(next === 'library' || next === 'mous' ? next : 'labs')
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  const changeTab = (next: MainTab) => {
    setTab(next)
    const params = new URLSearchParams(window.location.search)
    if (next === 'labs') params.delete('tab')
    else params.set('tab', next)
    const value = params.toString()
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${value ? `?${value}` : ''}${window.location.hash}`,
    )
  }

  const departments = useMemo(() => {
    const entries = new Map<string, string>()
    facilities.forEach((facility) => {
      const department = departmentFor(facility)
      if (department) entries.set(department.slug, department.name)
    })
    return [...entries.entries()].sort((a, b) => a[1].localeCompare(b[1]))
  }, [facilities])
  const filteredFacilities = useMemo(() => {
    const term = query.trim().toLowerCase()
    return facilities.filter((facility) => {
      if (facility.type !== 'laboratory') return false
      if (department !== 'all' && departmentFor(facility)?.slug !== department) return false
      if (!term) return true
      const values = [
        facility.name,
        facility.location,
        facility.type,
        departmentFor(facility)?.name,
        ...(facility.lab?.software || []).map((item) => item.name),
        ...(facility.lab?.subjects || []).flatMap((item) => [
          item.name,
          item.code,
          item.classSemester,
        ]),
      ]
      return values.filter(Boolean).some((value) => value?.toLowerCase().includes(term))
    })
  }, [department, facilities, query])
  const filteredMous = useMemo(() => {
    const term = query.trim().toLowerCase()
    return (page.partnerships || []).filter(
      (mou) =>
        (mouFilter === 'all' || mou.status === mouFilter) &&
        (!term || [mou.partner, mou.domain].some((value) => value.toLowerCase().includes(term))),
    )
  }, [mouFilter, page.partnerships, query])
  const reset = () => {
    setDepartment('all')
    setQuery('')
    setMouFilter('all')
  }
  const labCount = facilities.filter((facility) => facility.type === 'laboratory').length
  const campusFacilities = facilities.filter((facility) => facility.type !== 'laboratory')
  const openLab = (facility: Facility) => {
    setSelectedLab(facility)
    setLabImageIndex(0)
  }

  return (
    <>
      <div className="sticky top-[68px] z-30 border-b border-slate-200 bg-white/95 shadow-xs backdrop-blur-md xl:top-[128px]">
        <div className="mx-auto max-w-[92rem] px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-1.5 py-2.5 sm:flex sm:gap-6 sm:py-3">
            <button
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-all sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${tab === 'labs' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              onClick={() => changeTab('labs')}
              type="button"
            >
              <Beaker className="hidden h-4 w-4 sm:block" />
              <span className="sm:hidden">Labs ({labCount})</span>
              <span className="hidden sm:inline">Laboratories ({labCount})</span>
            </button>
            <button
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-all sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${tab === 'library' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              onClick={() => changeTab('library')}
              type="button"
            >
              <Book className="hidden h-4 w-4 sm:block" />
              <span className="sm:hidden">Library</span>
              <span className="hidden sm:inline">Library &amp; Campus</span>
            </button>
            <button
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-all sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${tab === 'mous' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              onClick={() => changeTab('mous')}
              type="button"
            >
              <ShieldCheck className="hidden h-4 w-4 sm:block" />
              <span className="sm:hidden">MOUs ({page.partnerships?.length || 0})</span>
              <span className="hidden sm:inline">
                Industry MOUs &amp; Collaborations ({page.partnerships?.length || 0})
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[92rem] px-4 py-6 sm:px-6 sm:py-10">
        {tab === 'labs' ? (
          <section className="space-y-5 sm:space-y-8">
            <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs sm:space-y-4 sm:p-5">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <input
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-10 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-primary"
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search labs, subjects or software"
                    type="search"
                    value={query}
                  />
                  {query ? (
                    <button
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400"
                      onClick={() => setQuery('')}
                      type="button"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
                <div className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Layers className="h-4 w-4 text-primary" />
                  Showing{' '}
                  <span className="font-bold text-slate-900">
                    {filteredFacilities.length}
                  </span> of {facilities.length} facilities
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2">
                <span className="mr-1 flex items-center gap-1 text-xs font-semibold text-slate-400">
                  <Filter className="h-3.5 w-3.5" />
                  Dept:
                </span>
                <button
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${department === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  onClick={() => setDepartment('all')}
                  type="button"
                >
                  All{' '}
                  <span className="ml-1 rounded-full bg-slate-200 px-1.5 py-0.5 text-[10px] text-slate-600">
                    {facilities.length}
                  </span>
                </button>
                {departments.map(([slug, name]) => (
                  <button
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${department === slug ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                    key={slug}
                    onClick={() => setDepartment(slug)}
                    type="button"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            {filteredFacilities.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                {filteredFacilities.map((facility) => {
                  const department = departmentFor(facility)
                  const subjects = facility.lab?.subjects?.length || 0
                  const software = facility.lab?.software?.length || 0
                  return (
                    <article
                      className="group flex min-h-64 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.35)] sm:rounded-2xl"
                      key={facility.id}
                    >
                      <div className="relative flex items-start justify-between gap-2 p-4 sm:p-5">
                        <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/[0.04] transition-transform duration-500 group-hover:scale-125" />
                        <p className="relative text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                          {labelForType(facility.type)}
                        </p>
                        {facility.location ? (
                          <span className="relative rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                            {facility.location}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="relative px-4 text-xl font-bold leading-tight text-title group-hover:text-primary sm:px-5 sm:text-2xl">
                        <Link
                          className="after:absolute after:inset-0"
                          href={`/facilities/${facility.slug}`}
                        >
                          {facility.name}
                        </Link>
                      </h3>
                      <p className="relative px-4 pt-3 text-sm font-semibold leading-5 text-muted sm:px-5">
                        {department?.name || 'Institute facility'}
                      </p>
                      <button
                        className="relative mx-4 mt-4 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:border-primary hover:bg-primary hover:text-white sm:mx-5"
                        onClick={() => openLab(facility)}
                        type="button"
                      >
                        View specifications
                      </button>
                      <dl className="relative mt-auto grid grid-cols-2 gap-4 border-t border-slate-200 px-4 pb-4 pt-5 text-sm sm:px-5">
                        {facility.type === 'laboratory' ? (
                          <>
                            <div>
                              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Subjects
                              </dt>
                              <dd className="mt-1 font-bold text-title">{subjects}</dd>
                            </div>
                            <div>
                              <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                Software
                              </dt>
                              <dd className="mt-1 font-bold text-title">{software}</dd>
                            </div>
                          </>
                        ) : (
                          <div className="col-span-2">
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                              Profile
                            </dt>
                            <dd className="mt-1 font-bold text-primary">View facility details</dd>
                          </div>
                        )}
                      </dl>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-12 text-center">
                <Search className="mx-auto h-8 w-8 text-slate-400" />
                <h4 className="text-lg font-bold text-slate-800">No facilities match your query</h4>
                <button
                  className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white"
                  onClick={reset}
                  type="button"
                >
                  Reset filters
                </button>
              </div>
            )}
          </section>
        ) : null}

        {tab === 'library' ? (
          <section className="space-y-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">
                Library &amp; campus
              </p>
              <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Campus facilities</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {(page.campusHighlights || []).map((highlight, index) => (
                <article
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
                  key={highlight.id || index}
                >
                  {highlight.legacyImageUrl ? (
                    <CmsImage
                      alt={highlight.title}
                      className="h-52 w-full object-cover"
                      legacyUrl={highlight.legacyImageUrl}
                    />
                  ) : null}
                  <div className="p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      {highlight.category}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-title">{highlight.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-body">{highlight.description}</p>
                    {highlight.facts?.length ? (
                      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
                        {highlight.facts.map((fact) => (
                          <div key={fact.id || fact.label}>
                            <dd className="font-bold text-title">{fact.value}</dd>
                            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted">
                              {fact.label}
                            </dt>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                    {highlight.features?.length ? (
                      <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-body">
                        {highlight.features.map((feature) => (
                          <li key={feature.id || feature.label}>{feature.label}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10">
              <h3 className="text-2xl font-bold text-title">Campus facilities directory</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {campusFacilities.map((facility) => (
                  <article
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
                    key={facility.id}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {labelForType(facility.type)}
                    </p>
                    <h4 className="mt-2 text-xl font-bold text-title group-hover:text-primary">
                      <Link href={`/facilities/${facility.slug}`}>{facility.name}</Link>
                    </h4>
                    {facility.location ? (
                      <p className="mt-2 text-sm font-semibold text-muted">{facility.location}</p>
                    ) : null}
                    <p className="mt-4 text-sm text-primary">View facility details</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {tab === 'mous' ? (
          <section className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Collaborations
                </p>
                <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">
                  Industry MOUs and partnerships
                </h2>
              </div>
              <div className="flex gap-2">
                <input
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm outline-none focus:border-primary"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search partners"
                  type="search"
                  value={query}
                />
                <select
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                  onChange={(event) => setMouFilter(event.target.value as typeof mouFilter)}
                  value={mouFilter}
                >
                  <option value="all">All statuses</option>
                  <option value="active">Active</option>
                  <option value="in-process">In process</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto rounded-3xl border border-slate-200">
              <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
                <thead className="bg-slate-950 text-white">
                  <tr>
                    {['Partner', 'Domain', 'MOU date', 'Expiry', 'Beneficiaries', 'Status'].map(
                      (heading) => (
                        <th className="px-5 py-4" key={heading}>
                          {heading}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredMous.map((mou, index) => (
                    <tr className="align-top" key={mou.id || index}>
                      <td className="px-5 py-4 font-bold text-title">{mou.partner}</td>
                      <td className="px-5 py-4 text-body">{mou.domain}</td>
                      <td className="px-5 py-4 text-body">{mou.mouDate}</td>
                      <td className="px-5 py-4 text-body">{mou.expiryDate}</td>
                      <td className="px-5 py-4 text-body">{mou.beneficiaries}</td>
                      <td className="px-5 py-4 font-semibold text-primary">
                        {mou.status === 'active' ? 'Active' : 'In process'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
      </div>
      {selectedLab ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLab(null)}
          role="dialog"
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 p-6 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-bold text-primary">
                    {selectedLab.location || 'Laboratory'}
                  </span>
                  {departmentFor(selectedLab) ? (
                    <span className="text-xs font-bold uppercase text-slate-500">
                      {departmentFor(selectedLab)?.name}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{selectedLab.name}</h3>
              </div>
              <button
                aria-label="Close specifications"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                onClick={() => setSelectedLab(null)}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-6 p-6">
              {selectedLab.gallery?.length ? (
                <div className="space-y-3">
                  <div className="relative h-64 overflow-hidden rounded-2xl bg-slate-900">
                    {(() => {
                      const image = selectedLab.gallery?.[labImageIndex]?.image
                      return (
                        <CmsImage
                          alt={selectedLab.name}
                          className="h-full w-full object-cover"
                          media={image}
                        />
                      )
                    })()}
                    {selectedLab.gallery.length > 1 ? (
                      <>
                        <button
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/60 text-white"
                          onClick={() =>
                            setLabImageIndex((index) =>
                              index ? index - 1 : selectedLab.gallery!.length - 1,
                            )
                          }
                          type="button"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/60 text-white"
                          onClick={() =>
                            setLabImageIndex((index) => (index + 1) % selectedLab.gallery!.length)
                          }
                          type="button"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div className="space-y-2 rounded-2xl bg-slate-100 p-8 text-center text-slate-500">
                  <Camera className="mx-auto h-8 w-8 text-slate-400" />
                  <p className="text-xs font-semibold">
                    Official photography is not available for this facility.
                  </p>
                </div>
              )}
              <div>
                <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Laboratory description
                </h4>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  {selectedLab.description ? (
                    <RichTextContent data={selectedLab.description} />
                  ) : (
                    <p>Published laboratory details are available on the facility profile.</p>
                  )}
                </div>
              </div>
              {selectedLab.lab?.equipment ? (
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Equipment
                  </h4>
                  <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4 text-xs text-slate-800">
                    <RichTextContent data={selectedLab.lab.equipment} />
                  </div>
                </div>
              ) : null}
              <div className="grid gap-4 pt-2 md:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Installed software
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedLab.lab?.software || []).map((item) => (
                      <span
                        className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800"
                        key={item.id || item.name}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Subjects &amp; course codes
                  </h4>
                  <div className="space-y-1">
                    {(selectedLab.lab?.subjects || []).map((subject) => (
                      <div
                        className="text-xs font-medium text-slate-800"
                        key={subject.id || subject.name}
                      >
                        <span className="font-mono font-bold text-primary">
                          {subject.code || '—'}:
                        </span>{' '}
                        {subject.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                className="inline-flex w-fit rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white"
                href={`/facilities/${selectedLab.slug}`}
              >
                Open facility profile
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
