'use client'

import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { type MouseEvent, useState } from 'react'

import { KeyFiguresStrip } from '@/frontend/components/KeyFiguresStrip'
import PageHero from '@/frontend/components/PageHero'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'
import type { Page } from '@/payload-types'

function formatShiftLabel(shift: string): string {
  if (shift.includes('1st')) return '1st Shift'
  if (shift.includes('2nd')) return '2nd Shift'
  return shift
}

export function BrochureTemplate({ page }: { page: Page }) {
  const reference = page.referencePresentation
  const brochure = reference?.brochureData

  const heroImage = findSafeResourceUrl(reference?.legacyHeroImageUrl)
  const latestPdfUrl = findSafeResourceUrl(brochure?.latestPdfUrl)
  const portalUrl = findSafeHref(brochure?.portalUrl)

  const features = (brochure?.features || []).flatMap((feat) => {
    const anchor = findSafeHref(feat.anchor)
    return anchor ? [{ ...feat, anchor }] : []
  })

  const cutoffRows = brochure?.cutoffData || []

  const olderBrochures = (brochure?.olderBrochures || []).flatMap((item) => {
    const url = findSafeResourceUrl(item.url)
    return url ? [{ ...item, url }] : []
  })

  const hasLatest = Boolean(
    brochure?.latestTitle || brochure?.latestSummary || latestPdfUrl || features.length > 0,
  )
  const hasContent = hasLatest || cutoffRows.length > 0 || olderBrochures.length > 0

  const [showOlder, setShowOlder] = useState(false)
  const [activeQuotaTab, setActiveQuotaTab] = useState<'delhi' | 'outside'>('delhi')

  const scrollToAnchor = (event: MouseEvent<HTMLAnchorElement>, anchor: string) => {
    if (!anchor.startsWith('#')) return
    event.preventDefault()
    const targetId = anchor.slice(1)
    const element = targetId ? document.getElementById(targetId) : null
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <article className="min-h-screen bg-slate-50/50 transition-colors duration-300">
      <PageHero
        title="Information"
        accentTitle="Bulletins & Brochure"
        description={reference?.subtitle || page.summary || undefined}
        breadcrumbs={[{ label: 'Admissions' }, { label: 'Brochure' }]}
        heroImage={heroImage}
        heroImageAlt={reference?.heroImageAlt || undefined}
      />

      <KeyFiguresStrip items={reference?.metrics || undefined} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-6 sm:space-y-10">
        {!hasContent ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-card">
            Information bulletins and admission cut-off data have not been published yet.
          </section>
        ) : null}

        {hasLatest ? (
          <section className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-wider rounded-full">
                  <Sparkles className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                  Latest Release
                </span>
                {brochure?.session ? (
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-full border border-slate-200">
                    Session {brochure.session}
                  </span>
                ) : null}
              </div>
              <span className="text-xs text-slate-500 font-medium flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1 text-slate-400" aria-hidden="true" /> Official
                GGSIPU Affiliated Document
              </span>
            </div>

            {brochure?.latestTitle || brochure?.latestSummary ? (
              <div className="mb-6">
                {brochure?.latestTitle ? (
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                    {brochure.latestTitle}
                  </h2>
                ) : null}
                {brochure?.latestSummary ? (
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
                    {brochure.latestSummary}
                  </p>
                ) : null}
              </div>
            ) : null}

            {features.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-6 sm:mb-8 bg-slate-50 p-2.5 sm:p-4 rounded-2xl border border-slate-200/80">
                {features.map((feat, idx) => {
                  const key = feat.id || `${feat.title}-${idx}`
                  if (feat.isInternal) {
                    return (
                      <a
                        key={key}
                        href={feat.anchor}
                        onClick={(event) => scrollToAnchor(event, feat.anchor)}
                        className="flex items-center justify-between text-xs sm:text-sm text-slate-700 hover:text-primary p-2.5 rounded-xl hover:bg-white transition-all font-semibold border border-transparent hover:border-primary/20 shadow-xs hover:shadow-sm group cursor-pointer"
                      >
                        <div className="flex items-center">
                          <BookOpen className="w-4 h-4 mr-2 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                          <span>{feat.title}</span>
                        </div>
                        <span className="inline-flex items-center text-[11px] font-semibold text-primary bg-primary/5 px-2 py-0.5 rounded-md group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                          {feat.badge || 'Jump to Section'} &darr;
                        </span>
                      </a>
                    )
                  }

                  return (
                    <Link
                      key={key}
                      href={feat.anchor}
                      className="flex items-center justify-between text-xs sm:text-sm text-slate-700 hover:text-primary p-2.5 rounded-xl hover:bg-white transition-all font-semibold border border-transparent hover:border-primary/20 shadow-xs hover:shadow-sm group"
                    >
                      <div className="flex items-center">
                        <BookOpen className="w-4 h-4 mr-2 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                        <span>{feat.title}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </Link>
                  )
                })}
              </div>
            ) : null}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="flex flex-col text-xs text-slate-500 font-medium">
                <span className="flex items-center">
                  <FileText className="w-4 h-4 mr-1.5 text-slate-400" />
                  Format: PDF | High Resolution Official Copy
                </span>
                {brochure?.cetCodeNote ? (
                  <span className="text-[11px] text-slate-400 mt-0.5">{brochure.cetCodeNote}</span>
                ) : null}
              </div>
              {latestPdfUrl ? (
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={latestPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl flex items-center justify-center transition-all shadow-md hover:shadow-lg focus:ring-4 focus:ring-primary/20 shrink-0 text-sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Latest Brochure (PDF)
                  </a>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {cutoffRows.length > 0 ? (
          <section
            id="cutoff-ranks"
            className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-card space-y-5 sm:space-y-6 scroll-mt-40"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-[11px] font-semibold mb-2">
                  <Award className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" /> Official
                  GGSIPU Counseling Matrix
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  JEE Main Cut-Off Ranks (All India CRL)
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl">
                  Opening and closing Common Rank List (CRL) ranks for general category admissions
                  through GGSIPU Centralized Counseling across Delhi Region (85% Home State) and
                  Outside Delhi Region (15% All India).
                </p>
              </div>

              <div className="flex items-center p-1 bg-slate-100 rounded-2xl shrink-0 self-start md:self-auto">
                <button
                  type="button"
                  aria-pressed={activeQuotaTab === 'delhi'}
                  onClick={() => setActiveQuotaTab('delhi')}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeQuotaTab === 'delhi'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Delhi Region (85%)
                </button>
                <button
                  type="button"
                  aria-pressed={activeQuotaTab === 'outside'}
                  onClick={() => setActiveQuotaTab('outside')}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                    activeQuotaTab === 'outside'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Outside Delhi (15%)
                </button>
              </div>
            </div>

            <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 text-slate-700 font-bold border-b border-slate-200">
                    <th className="p-3.5">Branch Name</th>
                    <th className="p-3.5">Shift</th>
                    <th className="p-3.5">Approved Intake</th>
                    <th className="p-3.5 text-primary">
                      {activeQuotaTab === 'delhi'
                        ? 'Delhi Opening CRL'
                        : 'Outside Delhi Opening CRL'}
                    </th>
                    <th className="p-3.5 text-primary">
                      {activeQuotaTab === 'delhi'
                        ? 'Delhi Closing CRL'
                        : 'Outside Delhi Closing CRL'}
                    </th>
                    <th className="p-3.5">Key Industry Recruiters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {cutoffRows.map((row, index) => (
                    <tr
                      key={row.id || `${row.code}-${index}`}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="p-3.5 font-bold text-slate-900">
                        <div>{row.branch}</div>
                        <span className="text-[11px] text-slate-500 font-normal">
                          Code: {row.code}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            row.shift.includes('1st')
                              ? 'bg-primary/5 text-primary border border-primary/15'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}
                        >
                          {row.shift}
                        </span>
                      </td>
                      <td className="p-3.5 font-semibold text-slate-700 tabular-nums">
                        {row.intake}
                      </td>
                      <td className="p-3.5 font-semibold text-slate-800 tabular-nums">
                        {activeQuotaTab === 'delhi' ? row.delhiOpening : row.outsideOpening}
                      </td>
                      <td className="p-3.5 font-bold text-primary bg-primary/5 tabular-nums">
                        {activeQuotaTab === 'delhi' ? row.delhiClosing : row.outsideClosing}
                      </td>
                      <td className="p-3.5 text-slate-600 font-medium">
                        {row.topRecruiter || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="md:hidden divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
              {cutoffRows.map((row, index) => (
                <li key={row.id || `${row.code}-${index}`} className="p-3.5 bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 leading-snug">
                        {row.branch}
                      </div>
                      <div className="text-[11px] text-slate-500">Code: {row.code}</div>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        row.shift.includes('1st')
                          ? 'bg-primary/5 text-primary border border-primary/15'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {formatShiftLabel(row.shift)}
                    </span>
                  </div>
                  <dl className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-slate-50 py-1.5">
                      <dt className="text-[10px] text-slate-500">Intake</dt>
                      <dd className="text-xs font-semibold text-slate-800 tabular-nums">
                        {row.intake}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-slate-50 py-1.5">
                      <dt className="text-[10px] text-slate-500">Opening</dt>
                      <dd className="text-xs font-semibold text-slate-800 tabular-nums">
                        {activeQuotaTab === 'delhi' ? row.delhiOpening : row.outsideOpening}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-primary/5 py-1.5">
                      <dt className="text-[10px] text-slate-500">Closing</dt>
                      <dd className="text-xs font-bold text-primary tabular-nums">
                        {activeQuotaTab === 'delhi' ? row.delhiClosing : row.outsideClosing}
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Delhi Quota Eligibility (85% Reservation):</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  Candidates who have passed their qualifying 10+2 examination from any recognized
                  school or institution located within the National Capital Territory of Delhi are
                  categorized under Delhi Region (OPNDHS).
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>Outside Delhi Quota (15% All India):</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">
                  Candidates passing 10+2 from schools outside the NCT of Delhi are considered under
                  the All India/Outside Delhi category (OPNDOS). Rank cut-offs are correspondingly
                  higher due to national competition.
                </p>
              </div>
            </div>

            {brochure?.advisoryNote ? (
              <div className="flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-xs font-medium text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                <span>{brochure.advisoryNote}</span>
              </div>
            ) : null}

            {portalUrl ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-primary/5 border border-primary/20 rounded-2xl">
                <div className="text-xs text-slate-700 font-medium">
                  <strong>Ready to participate in GGSIPU B.Tech Counseling?</strong> Register on
                  the official portal with CET Code 150.
                </div>
                <a
                  href={portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl shadow-xs transition-all whitespace-nowrap"
                >
                  <span>Visit GGSIPU Admissions Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : null}
          </section>
        ) : null}

        {olderBrochures.length > 0 ? (
          <>
            <div className="flex flex-col items-center justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowOlder((value) => !value)}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-800 font-bold rounded-2xl border border-slate-300 hover:border-slate-400 shadow-sm hover:shadow-md transition-all duration-300 text-sm gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-expanded={showOlder}
              >
                <CalendarDays className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                <span>{showOlder ? 'Hide Older Brochures' : 'View Older Brochures'}</span>
                <span className="px-2 py-0.5 bg-slate-100 group-hover:bg-primary/5 text-slate-600 group-hover:text-primary text-xs font-bold rounded-full border border-slate-200">
                  {olderBrochures.length} Archives
                </span>
                {showOlder ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 group-hover:translate-y-[-2px] transition-transform" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 group-hover:translate-y-[2px] transition-transform" />
                )}
              </button>
              <p className="text-xs text-slate-400 mt-2 font-medium">
                {showOlder
                  ? 'Showing archived academic session bulletins'
                  : 'Click to explore past academic session bulletins'}
              </p>
            </div>

            {showOlder ? (
              <section className="bg-white border border-slate-200 rounded-3xl shadow-card overflow-hidden animate-fade-in">
                <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 flex items-center text-sm sm:text-base">
                    <Clock className="w-4 h-4 mr-2 text-slate-500" />
                    Archived Information Bulletins
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">Past Sessions</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {olderBrochures.map((item, index) => (
                    <div
                      key={item.id || `${item.label}-${index}`}
                      className="p-4 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between hover:bg-slate-50/70 transition-colors group gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-xl font-bold text-slate-800 group-hover:text-primary transition-colors">
                            {item.year || item.label}
                          </h4>
                          <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-xs font-semibold rounded-md border border-slate-200">
                            Archived
                          </span>
                        </div>
                        {item.title ? (
                          <p className="text-slate-800 font-semibold text-sm mb-1">{item.title}</p>
                        ) : null}
                        {item.description ? (
                          <p className="text-slate-500 font-medium text-xs">{item.description}</p>
                        ) : null}
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-xl border border-slate-300 hover:border-slate-400 flex items-center justify-center transition-all text-xs shrink-0 shadow-xs"
                      >
                        <Download className="w-4 h-4 mr-2 text-slate-500" />
                        Download PDF
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : null}

        <div className="p-5 bg-white border border-slate-200 rounded-2xl text-center">
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            <strong>Note:</strong> Information bulletins contain historical guidelines, fee rules,
            and admission criteria approved by GGSIPU for their respective academic years. For
            current year admissions, please refer to the latest release above and GGSIPU counseling
            schedules.
          </p>
        </div>
      </div>
    </article>
  )
}
