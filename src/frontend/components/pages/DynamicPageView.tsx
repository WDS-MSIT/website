'use client'

import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react'

import { KeyFiguresStrip } from '@/frontend/components/KeyFiguresStrip'
import PageHero from '@/frontend/components/PageHero'
import { FeePaymentPortal } from '@/frontend/components/pages/FeePaymentPortal'
import { NewslettersMagazines } from '@/frontend/components/pages/NewslettersMagazines'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'
import type { Page } from '@/payload-types'

export type TocItem = {
  id: string
  label: string
}

const SMES_PORTAL_URL = 'https://surajmalmemorialeducationsociety.org/'

function splitHeroTitle(fullTitle: string): { title: string; accentTitle: string } {
  const words = fullTitle.trim().split(/\s+/).filter(Boolean)
  if (words.length <= 1) {
    return { title: '', accentTitle: fullTitle }
  }
  return {
    title: words.slice(0, -1).join(' '),
    accentTitle: words[words.length - 1],
  }
}

function SmesRedirectView() {
  useEffect(() => {
    window.location.replace(SMES_PORTAL_URL)
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6 animate-fade-in">
        <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mx-auto">
          <ExternalLink className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Surajmal Memorial Education Society</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Redirecting you to the official SMES society portal (
            <code className="text-primary font-mono text-xs">
              surajmalmemorialeducationsociety.org
            </code>
            )...
          </p>
        </div>
        <div className="pt-2">
          <a
            href={SMES_PORTAL_URL}
            className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg text-sm"
          >
            <span>Open SMES Portal Now</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        <div>
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-700 font-semibold underline">
            &larr; Return to MSIT Homepage
          </Link>
        </div>
      </div>
    </main>
  )
}

export function DynamicPageView({
  page,
  tocItems,
  children,
}: {
  page: Page
  tocItems: TocItem[]
  children: ReactNode
}) {
  const router = useRouter()
  const reference = page.referencePresentation
  const slug = page.slug
  const isSmes = slug === 'about/smes' || slug === 'smes'
  const isMagazines = slug === 'publications/magazines' || slug === 'newsletters-magazines'
  const isOnlineFee = slug === 'students/online-fee' || slug === 'online-fee'

  const [activeFeeTab, setActiveFeeTab] = useState('pay')
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number | null>(null)
  const [activeTocId, setActiveTocId] = useState<string | null>(null)
  const sidebarRef = useRef<HTMLDivElement | null>(null)
  const [sidebarTop, setSidebarTop] = useState(160)
  const [sidebarMode, setSidebarMode] = useState<'pin' | 'toc' | 'bottom'>('pin')

  // Sidebar scroll/pin behavior ported from ../msit-website-reference/pages/DynamicPage.tsx
  useEffect(() => {
    if (isSmes || isMagazines) return
    const el = sidebarRef.current
    if (!el) return

    let frame = 0
    const update = () => {
      frame = 0
      const header = document.querySelector('header')
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 128
      const pinned = Math.round(headerBottom + 32)
      const cards = ([...el.children] as HTMLElement[]).filter((child) => child.offsetHeight > 0)
      const contentH =
        cards.reduce((sum, child) => sum + child.offsetHeight, 0) +
        24 * Math.max(0, cards.length - 1)
      const room = window.innerHeight - pinned - 24
      const hasToc = Boolean(el.querySelector('nav[aria-label="On this page"]'))
      if (contentH <= room) {
        setSidebarMode('pin')
        setSidebarTop(pinned)
      } else if (hasToc) {
        setSidebarMode('toc')
        setSidebarTop(pinned)
      } else {
        setSidebarMode('bottom')
        setSidebarTop(Math.min(pinned, window.innerHeight - contentH - 24))
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    const resizeObserver = new ResizeObserver(schedule)
    resizeObserver.observe(el)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [slug, isSmes, isMagazines])

  // Active TOC scrollspy
  useEffect(() => {
    if (isSmes || isMagazines || tocItems.length < 3) return
    let frame = 0
    const update = () => {
      frame = 0
      let current = tocItems[0].id
      for (const item of tocItems) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 180) current = item.id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = tocItems[tocItems.length - 1].id
      }
      setActiveTocId(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [tocItems, isSmes, isMagazines])

  if (isSmes) {
    return <SmesRedirectView />
  }

  const { title: heroTitle, accentTitle } = splitHeroTitle(page.title)
  const heroImage = findSafeResourceUrl(reference?.legacyHeroImageUrl)
  const description = reference?.subtitle || page.summary || undefined

  if (isMagazines) {
    return (
      <main className="min-h-screen bg-white transition-colors duration-300">
        <PageHero
          title={heroTitle}
          accentTitle={accentTitle}
          description={description}
          breadcrumbs={[{ label: page.title }]}
          heroImage={heroImage}
          heroImageAlt={reference?.heroImageAlt || undefined}
        />
        <section className="bg-slate-50 border-b border-slate-100 transition-colors">
          <NewslettersMagazines data={reference?.catalog} />
        </section>
      </main>
    )
  }

  const fullWidth = reference?.layout === 'full'
  const metrics = reference?.metrics || []
  const heroStrip = Boolean(reference?.statsStrip && metrics.length > 0)
  const faqs = reference?.faqs || []
  const bulletPoints = reference?.bulletPoints || []

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    event.preventDefault()
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 150,
      behavior: 'smooth',
    })
    setActiveTocId(id)
  }

  const handleContentClick = (event: MouseEvent<HTMLDivElement>) => {
    const anchor = (event.target as Element).closest('a')
    if (!anchor) return
    const href = anchor.getAttribute('href')
    if (!href) return
    if (href.startsWith('/') && !href.startsWith('//')) {
      event.preventDefault()
      router.push(href)
    }
  }

  return (
    <main className="min-h-screen bg-white transition-colors duration-300">
      <PageHero
        title={heroTitle}
        accentTitle={accentTitle}
        description={description}
        breadcrumbs={[{ label: page.title }]}
        heroImage={heroImage}
        heroImageAlt={reference?.heroImageAlt || undefined}
      />

      {heroStrip ? <KeyFiguresStrip items={metrics} className="max-w-[92rem]" /> : null}

      {fullWidth && metrics.length > 0 ? (
        <section aria-label="Key figures" className="bg-white border-b border-slate-200">
          <div className="max-w-[92rem] mx-auto px-4 sm:px-6">
            <div className={`grid grid-cols-2 ${metrics.length >= 4 ? 'lg:grid-cols-4' : ''}`}>
              {metrics.map((stat, i) => {
                const pad = i === 0 ? 'pl-0' : i === 2 ? 'pl-0 lg:pl-8' : 'pl-5 lg:pl-8'
                const lines = `${i % 2 === 1 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''}`
                const targetUrl = findSafeHref(stat.url)
                const hasLink = Boolean(targetUrl)

                const content = (
                  <div
                    className={`py-3 lg:py-5 pr-4 ${pad} ${lines} border-slate-200 h-full flex flex-col justify-between transition-colors ${
                      hasLink ? 'hover:bg-primary/5 cursor-pointer group' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`text-xl sm:text-2xl font-bold tabular-nums leading-tight transition-colors ${
                          hasLink ? 'text-title group-hover:text-primary' : 'text-title'
                        }`}
                      >
                        {stat.value}
                      </div>
                      {hasLink ? (
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      ) : null}
                    </div>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted flex items-center gap-1">
                      <span className={hasLink ? 'group-hover:text-slate-900 transition-colors' : ''}>
                        {stat.label}
                      </span>
                      {hasLink ? (
                        <span className="text-primary text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                          &rarr;
                        </span>
                      ) : null}
                    </div>
                  </div>
                )

                if (!targetUrl) {
                  return (
                    <div key={stat.id || `${stat.label}-${i}`} className="h-full">
                      {content}
                    </div>
                  )
                }

                return /^https?:/i.test(targetUrl) ? (
                  <a
                    key={stat.id || `${stat.label}-${i}`}
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={stat.id || `${stat.label}-${i}`}
                    href={targetUrl}
                    className="block h-full focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                  >
                    {content}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* MAIN CONTENT LAYOUT */}
      <section
        className={`${fullWidth ? 'py-8 sm:py-16' : 'py-12 sm:py-24'} bg-white relative transition-colors`}
      >
        <div className="max-w-[92rem] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Main Typography Area */}
            <div className={`w-full ${fullWidth ? '' : 'lg:w-2/3'} order-1 lg:order-1`}>
              {!fullWidth && !heroStrip && metrics.length > 0 ? (
                <div className="lg:hidden grid grid-cols-2 gap-2 mb-6">
                  {metrics.map((stat, i) => {
                    const target = findSafeHref(stat.url)
                    const body = (
                      <>
                        <span className="block text-base font-bold text-title tabular-nums leading-tight">
                          {stat.value}
                        </span>
                        <span className="block mt-0.5 text-[10px] font-bold uppercase tracking-wider text-muted leading-snug">
                          {stat.label}
                        </span>
                      </>
                    )
                    const box = 'block px-3 py-2.5 rounded-xl bg-surface ring-1 ring-slate-200/80'
                    if (!target) {
                      return (
                        <div key={stat.id || `${stat.label}-${i}`} className={box}>
                          {body}
                        </div>
                      )
                    }
                    return /^https?:/i.test(target) ? (
                      <a
                        key={stat.id || `${stat.label}-${i}`}
                        href={target}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${box} no-underline`}
                      >
                        {body}
                      </a>
                    ) : (
                      <Link
                        key={stat.id || `${stat.label}-${i}`}
                        href={target}
                        className={`${box} no-underline`}
                      >
                        {body}
                      </Link>
                    )
                  })}
                </div>
              ) : null}

              {isOnlineFee ? (
                <FeePaymentPortal
                  activeTab={activeFeeTab}
                  setActiveTab={setActiveFeeTab}
                  data={reference?.fees}
                />
              ) : (
                <div
                  className={`prose prose-sm sm:prose-lg prose-slate max-w-none font-normal leading-loose text-body ${
                    fullWidth ? 'policy-page' : ''
                  }`}
                  onClick={handleContentClick}
                >
                  {children}
                </div>
              )}
            </div>

            {/* Interactive Sidebar */}
            <div className={`${fullWidth ? 'hidden' : 'w-full lg:w-1/3'} order-2 lg:order-2`}>
              <div
                ref={sidebarRef}
                className={
                  sidebarMode === 'toc' ? 'lg:h-full flex flex-col gap-6' : 'lg:sticky space-y-6'
                }
                style={sidebarMode === 'toc' ? undefined : { top: sidebarTop }}
              >
                {/* Stats Cards */}
                {!heroStrip && metrics.length > 0 ? (
                  <div className="hidden lg:grid grid-cols-2 gap-4">
                    {metrics.map((stat, i) => {
                      const targetUrl = findSafeHref(stat.url)
                      const hasLink = Boolean(targetUrl)
                      const isExternal = Boolean(targetUrl && /^https?:/i.test(targetUrl))

                      const cardInner = (
                        <div
                          className={`p-6 rounded-2xl border transition-all h-full flex flex-col justify-between ${
                            hasLink
                              ? 'bg-surface hover:bg-white border-slate-200/90 hover:border-primary/40 hover:shadow-md cursor-pointer group'
                              : 'bg-surface border-slate-100 shadow-card'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <div
                                className={`text-2xl font-bold transition-colors ${
                                  hasLink ? 'text-title group-hover:text-primary' : 'text-title'
                                }`}
                              >
                                {stat.value}
                              </div>
                              {hasLink ? (
                                <div className="w-6 h-6 rounded-full bg-primary/5 text-primary flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </div>
                              ) : null}
                            </div>
                            <div className="text-xs font-bold uppercase tracking-widest text-muted">
                              {stat.label}
                            </div>
                          </div>
                          {stat.description ? (
                            <p className="text-[11px] text-slate-500 mt-2 leading-snug font-normal">
                              {stat.description}
                            </p>
                          ) : null}
                        </div>
                      )

                      if (!targetUrl) {
                        return <div key={stat.id || `${stat.label}-${i}`}>{cardInner}</div>
                      }

                      if (isExternal) {
                        return (
                          <a
                            key={stat.id || `${stat.label}-${i}`}
                            href={targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-inherit no-underline"
                          >
                            {cardInner}
                          </a>
                        )
                      }

                      return (
                        <Link
                          key={stat.id || `${stat.label}-${i}`}
                          href={targetUrl}
                          className="block text-inherit no-underline"
                        >
                          {cardInner}
                        </Link>
                      )
                    })}
                  </div>
                ) : null}

                {/* On this page */}
                {tocItems.length >= 3 ? (
                  <nav
                    aria-label="On this page"
                    className={`hidden lg:block bg-white p-5 rounded-2xl border border-slate-200 shadow-card ${
                      sidebarMode === 'toc' ? 'lg:order-last lg:sticky' : ''
                    }`}
                    style={sidebarMode === 'toc' ? { top: sidebarTop } : undefined}
                  >
                    <h4 className="px-3 mb-2 text-xs font-bold uppercase tracking-widest text-muted">
                      On this page
                    </h4>
                    <ul className="space-y-0.5">
                      {tocItems.map((item) => {
                        const active = activeTocId === item.id
                        return (
                          <li key={item.id}>
                            <a
                              href={`/${slug}#${item.id}`}
                              onClick={(event) => scrollToSection(event, item.id)}
                              aria-current={active ? 'location' : undefined}
                              className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                                active
                                  ? 'bg-primary/5 text-primary'
                                  : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                              }`}
                            >
                              {item.label}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>
                ) : null}

                {/* FAQs */}
                {faqs.length > 0 ? (
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-card">
                    <h4 className="text-lg font-bold text-title mb-4">Frequently asked questions</h4>
                    <div className="divide-y divide-slate-200">
                      {faqs.map((faq, i) => (
                        <details
                          key={faq.id || `${faq.question}-${i}`}
                          className="group py-3 first:pt-0 last:pb-0"
                        >
                          <summary className="flex items-start justify-between gap-3 cursor-pointer list-none text-sm font-semibold text-slate-900 hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                            <span>{faq.question}</span>
                            <ChevronDown className="w-4 h-4 mt-0.5 shrink-0 text-slate-400 group-open:rotate-180 group-open:text-primary transition-transform" />
                          </summary>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Key Highlights */}
                {bulletPoints.length > 0 ? (
                  <div className="bg-white p-6 sm:p-8 rounded-2xl text-slate-900 shadow-card border border-slate-200">
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
                      <h4 className="text-base sm:text-lg font-bold flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        Key Highlights
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
                        Interactive
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {bulletPoints.map((point, i) => {
                        const labelText = point.label
                        const pointUrl = findSafeHref(point.url)
                        const detailText = point.detail
                        const actionText =
                          point.actionText ||
                          (pointUrl
                            ? /^https?:/i.test(pointUrl)
                              ? 'Visit Official Portal'
                              : 'Learn More'
                            : null)

                        const isActiveFeeTab =
                          isOnlineFee &&
                          ((labelText.includes('Payment') && activeFeeTab === 'pay') ||
                            (labelText.includes('Receipt') && activeFeeTab === 'receipt') ||
                            (labelText.includes('Refund') && activeFeeTab === 'refund'))

                        const isExpanded = activeHighlightIndex === i
                        const isActive = isActiveFeeTab || isExpanded
                        const isDirectLink = Boolean(pointUrl && !detailText && !isActiveFeeTab)
                        const isExternal = Boolean(pointUrl && /^https?:/i.test(pointUrl))

                        const handleClick = () => {
                          if (isOnlineFee) {
                            if (labelText.includes('Payment')) setActiveFeeTab('pay')
                            else if (labelText.includes('Receipt')) setActiveFeeTab('receipt')
                            else if (labelText.includes('Refund')) setActiveFeeTab('refund')
                          }
                          setActiveHighlightIndex(isExpanded ? null : i)
                        }

                        if (isDirectLink && pointUrl) {
                          const inner = (
                            <>
                              <div className="flex items-center gap-3 min-w-0 pr-2">
                                <ArrowRight className="w-4 h-4 text-primary shrink-0 group-hover:translate-x-0.5 transition-transform" />
                                <span
                                  className="text-sm font-semibold truncate"
                                  dangerouslySetInnerHTML={{ __html: labelText }}
                                />
                              </div>
                              {isExternal ? (
                                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-primary shrink-0 transition-colors" />
                              ) : (
                                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary shrink-0 transition-colors" />
                              )}
                            </>
                          )

                          const linkClass =
                            'flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-primary/5 border border-slate-200/70 hover:border-primary/30 text-slate-700 hover:text-primary transition-all group cursor-pointer'

                          return (
                            <li key={point.id || `${labelText}-${i}`}>
                              {isExternal ? (
                                <a
                                  href={pointUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={linkClass}
                                >
                                  {inner}
                                </a>
                              ) : (
                                <Link href={pointUrl} className={linkClass}>
                                  {inner}
                                </Link>
                              )}
                            </li>
                          )
                        }

                        return (
                          <li
                            key={point.id || `${labelText}-${i}`}
                            className={`rounded-xl border transition-all ${
                              isExpanded
                                ? 'bg-primary/5 border-primary/30'
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200/70'
                            }`}
                          >
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={handleClick}
                              onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                  event.preventDefault()
                                  handleClick()
                                }
                              }}
                              aria-expanded={isExpanded}
                              className="w-full flex items-center justify-between p-3.5 text-left transition-colors cursor-pointer group focus:outline-none"
                            >
                              <div className="flex items-center gap-3 min-w-0 pr-2">
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                                    isActive
                                      ? 'bg-primary scale-125'
                                      : 'bg-slate-300 group-hover:bg-slate-400'
                                  }`}
                                />
                                <span
                                  className={`text-sm font-semibold transition-colors ${
                                    isActive
                                      ? 'text-primary font-bold'
                                      : 'text-slate-700 group-hover:text-slate-900'
                                  }`}
                                  dangerouslySetInnerHTML={{ __html: labelText }}
                                />
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                {pointUrl ? (
                                  <button
                                    type="button"
                                    onClick={(event) => {
                                      event.stopPropagation()
                                      if (isExternal) {
                                        window.open(pointUrl, '_blank', 'noopener,noreferrer')
                                      } else {
                                        router.push(pointUrl)
                                      }
                                    }}
                                    title="Direct link"
                                    aria-label="Direct link"
                                    className="p-1 rounded-md text-slate-400 hover:text-primary hover:bg-slate-100 transition-colors cursor-pointer"
                                  >
                                    {isExternal ? (
                                      <ExternalLink size={13} />
                                    ) : (
                                      <ArrowRight size={13} />
                                    )}
                                  </button>
                                ) : null}
                                <ChevronDown
                                  className={`w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-transform duration-300 ${
                                    isExpanded ? 'rotate-180 text-primary' : ''
                                  }`}
                                />
                              </div>
                            </div>

                            {isExpanded && detailText ? (
                              <div className="px-4 pb-4 pt-1 text-xs text-slate-600 border-t border-slate-200/70 space-y-3 animate-fade-in">
                                <p className="leading-relaxed font-normal text-slate-600">
                                  {detailText}
                                </p>
                                {pointUrl ? (
                                  <div className="pt-1">
                                    {isExternal ? (
                                      <a
                                        href={pointUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(event) => event.stopPropagation()}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-sm hover:shadow transition-all group/btn"
                                      >
                                        <span>{actionText || 'Visit Official Portal'}</span>
                                        <ExternalLink
                                          size={12}
                                          className="group-hover/btn:translate-x-0.5 transition-transform"
                                        />
                                      </a>
                                    ) : (
                                      <Link
                                        href={pointUrl}
                                        onClick={(event) => event.stopPropagation()}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-bold text-xs shadow-sm hover:shadow transition-all group/btn"
                                      >
                                        <span>{actionText || 'Explore Page'}</span>
                                        <ArrowRight
                                          size={12}
                                          className="group-hover/btn:translate-x-0.5 transition-transform"
                                        />
                                      </Link>
                                    )}
                                  </div>
                                ) : null}
                              </div>
                            ) : null}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ) : null}

                {/* Custom Sidebar Content */}
                {reference?.sidebarHtml ? (
                  <div
                    onClick={handleContentClick}
                    dangerouslySetInnerHTML={{ __html: reference.sidebarHtml }}
                  />
                ) : null}

                {/* Quick CTA */}
                {slug !== 'contact' ? (
                  <Link
                    href="/contact"
                    className="block p-6 rounded-2xl border-2 border-slate-100 hover:border-primary/20 bg-white transition-colors cursor-pointer group"
                  >
                    <h4 className="text-lg font-semibold text-title mb-2 group-hover:text-primary transition-colors">
                      Questions?
                    </h4>
                    <p className="text-sm text-muted font-light mb-4">
                      Contact the MSIT administrative desk directly.
                    </p>
                    <div className="text-primary font-medium text-sm flex items-center group-hover:translate-x-2 transition-transform">
                      Contact Us <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
