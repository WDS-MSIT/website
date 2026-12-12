'use client'

import Link from 'next/link'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import type { ReferenceContent, Society } from '@/payload-types'

const monogram = (name: string) => {
  const words = name
    .replace(/[()&,]/g, ' ')
    .split(/\s+/)
    .filter((word) => word && !['MSIT', 'of', 'the', 'and', 'for'].includes(word))
  if (!words.length) return name.slice(0, 2).toUpperCase()
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return `${words[0][0]}${words[1][0]}`.toUpperCase()
}

const categoryLabel = (society: Society) =>
  society.directoryCategory ||
  (society.category === 'unclassified'
    ? undefined
    : society.category.replace(/^./, (character) => character.toUpperCase()))

function SocietyLogo({ society }: { society: Society }) {
  const media = typeof society.logo === 'object' ? society.logo : undefined
  const logo = findSafeResourceUrl(media?.url) || findSafeResourceUrl(society.legacyLogoUrl)
  const [missing, setMissing] = useState<string>()
  const showLogo = logo && missing !== logo
  return (
    <div
      className={`w-7 h-7 sm:w-12 sm:h-12 rounded-md sm:rounded-xl flex items-center justify-center overflow-hidden shrink-0 ${showLogo ? 'bg-white ring-1 ring-slate-200 p-0.5 sm:p-1' : 'bg-slate-100 text-primary font-[Libre_Baskerville,serif] font-bold text-[10px] sm:text-base'}`}
    >
      {showLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt=""
          className="w-full h-full object-contain"
          onError={() => setMissing(logo)}
        />
      ) : (
        monogram(society.name)
      )}
    </div>
  )
}

function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    let frame: number | undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame = requestAnimationFrame(() => setValue(to))
      return () => {
        if (frame) cancelAnimationFrame(frame)
      }
    }
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.floor(to * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      if (frame) cancelAnimationFrame(frame)
    }
  }, [duration, to])
  return <span aria-label={to.toLocaleString('en-IN')}>{value.toLocaleString('en-IN')}</span>
}

function MetricValue({ value }: { value: string }) {
  const match = /^(\d[\d,]*)([+%]?)$/.exec(value)
  if (!match) return value
  return (
    <>
      <CountUp to={Number(match[1].replace(/,/g, ''))} duration={2000} />
      {match[2]}
    </>
  )
}

type Metric = NonNullable<NonNullable<ReferenceContent['societiesPage']>['metrics']>[number]

export function SocietyDirectory({
  societies,
  metrics = [],
}: {
  societies: Society[]
  metrics?: Metric[]
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const categories = useMemo(
    () => [
      'All',
      ...new Set(
        societies
          .map((society) => categoryLabel(society))
          .filter((value): value is string => Boolean(value)),
      ),
    ],
    [societies],
  )
  const filteredSocieties = useMemo(() => {
    const query = searchQuery.toLowerCase()
    return societies
      .filter((society) => {
        const category = categoryLabel(society)
        const matchesCategory = selectedCategory === 'All' || category === selectedCategory
        const matchesSearch = [society.name, society.tagline, society.overview, society.membership]
          .filter((value): value is string => Boolean(value))
          .some((value) => value.toLowerCase().includes(query))
        return matchesCategory && matchesSearch
      })
      .sort(
        (a, b) =>
          Number(Boolean(b.featuredInDirectory)) - Number(Boolean(a.featuredInDirectory)) ||
          a.sortOrder - b.sortOrder,
      )
  }, [searchQuery, selectedCategory, societies])
  const visibleMetrics: Metric[] = metrics.length
    ? metrics
    : [{ label: 'Active societies', value: String(societies.length) }]

  return (
    <div className="space-y-12 sm:space-y-16">
      <dl className="bg-white rounded-2xl px-4 py-4 sm:px-10 sm:py-5 grid grid-cols-3 gap-3 sm:gap-8 ring-1 ring-slate-200/70">
        {visibleMetrics.map((metric) => (
          <div
            key={metric.id || metric.label}
            className="flex flex-col-reverse md:flex-row-reverse items-center md:items-baseline justify-center gap-0.5 md:gap-2.5 text-center"
          >
            <dt className="text-[11px] sm:text-sm text-slate-600 whitespace-nowrap">
              {metric.label}
            </dt>
            <dd className="font-[Libre_Baskerville,serif] text-lg sm:text-3xl font-bold text-primary tabular-nums leading-none whitespace-nowrap">
              <MetricValue value={metric.value} />
            </dd>
          </div>
        ))}
      </dl>
      <section className="space-y-5 sm:space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4">
          <div>
            <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900">All societies</h3>
            <p className="mt-1 text-sm text-slate-600">
              {filteredSocieties.length} {filteredSocieties.length === 1 ? 'society' : 'societies'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>
          </div>
          <label className="relative w-full lg:w-80">
            <span className="sr-only">Search societies</span>
            <Search
              className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search by name or skill"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full pl-11 pr-4 py-2.5 sm:py-3 bg-white text-slate-900 placeholder:text-slate-500 rounded-xl text-sm outline-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary transition-shadow"
            />
          </label>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap ring-1 transition-colors cursor-pointer ${selectedCategory === category ? 'bg-primary text-white ring-primary' : 'bg-white text-slate-700 ring-slate-200 hover:text-primary'}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-x-2.5 gap-y-3 sm:gap-5">
          {filteredSocieties.map((item) => (
            <Link
              key={item.id}
              href={`/societies/${item.slug}`}
              className="group bg-white rounded-xl sm:rounded-2xl p-3 sm:p-6 flex flex-col ring-1 ring-slate-200/70 hover:ring-primary/40 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(15,23,42,0.35)] focus-visible:ring-2 focus-visible:ring-primary outline-none transition duration-200 ease-out"
            >
              <div className="flex items-start justify-between gap-2">
                <SocietyLogo society={item} />
                {item.featuredInDirectory && (
                  <span className="text-[9px] sm:text-xs font-semibold text-primary leading-none mt-0.5 sm:mt-0">
                    Flagship
                  </span>
                )}
              </div>
              <h4 className="mt-3 sm:mt-5 text-[12.5px] sm:text-lg font-bold text-slate-900 leading-snug line-clamp-2 sm:line-clamp-none group-hover:text-primary transition-colors">
                {item.name}
              </h4>
              <p className="hidden sm:block mt-0.5 text-sm font-medium text-primary line-clamp-2">
                {item.tagline}
              </p>
              <p className="hidden sm:block mt-3 text-sm text-slate-700 leading-relaxed line-clamp-3">
                {item.overview}
              </p>
              <div className="mt-auto pt-3 sm:pt-5 flex items-center justify-between gap-1 text-[10px] sm:text-xs text-slate-600">
                <span className="truncate">
                  <span className="hidden sm:inline">{categoryLabel(item)} · </span>
                  {item.foundedYear
                    ? `Est. ${item.foundedYear}`
                    : item.foundedOn
                      ? `Est. ${new Date(item.foundedOn).getFullYear()}`
                      : 'View profile'}
                </span>
                <ArrowRight
                  className="hidden sm:block w-4 h-4 text-primary shrink-0 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
        {filteredSocieties.length === 0 ? (
          <div className="text-center py-10 sm:py-16 bg-white rounded-2xl px-4">
            <p className="text-sm text-slate-700">
              No societies match “{searchQuery}” in {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setSearchQuery('')
              }}
              className="mt-4 px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold cursor-pointer hover:bg-primary/90 transition-colors"
            >
              Clear search and filters
            </button>
          </div>
        ) : null}
      </section>
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
          <h4 className="text-base sm:text-xl font-bold text-slate-900">
            Want to start a new student club or initiative?
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed">
            Students with unique technical ideas or community initiatives can submit proposals to
            the MSIT Student Welfare Committee and Faculty Board.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 bg-primary hover:bg-primary/90 text-white rounded-full text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
        >
          Contact coordinator
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
