'use client'

import { CmsImage } from '@/frontend/components/CmsImage'
import { Calendar, ChevronRight, Globe, Github, Linkedin, Mail, Star, X } from 'lucide-react'
import { type SyntheticEvent, useEffect, useState } from 'react'

import PageHero from '@/frontend/components/PageHero'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'
import type { Page } from '@/payload-types'

type TeamMember = NonNullable<NonNullable<Page['referencePresentation']>['teamMembers']>[number]

const fallbackAvatar = '/faculty/staff-avatar.webp'

const safeAvatarUrl = (img?: string | null): string =>
  findSafeResourceUrl(img) || fallbackAvatar

function safeMailtoHref(email?: string | null): string | undefined {
  if (!email) return undefined
  const trimmed = email.trim()
  if (trimmed.length === 0 || /\s/.test(trimmed) || !trimmed.includes('@')) {
    return undefined
  }
  return findSafeHref(`mailto:${trimmed}`)
}

const handleAvatarError = (event: SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.onerror = null
  event.currentTarget.src = fallbackAvatar
}

export function TeamTemplate({ page }: { page: Page }) {
  const [selected, setSelected] = useState<TeamMember | null>(null)
  const members = page.referencePresentation?.teamMembers || []

  useEffect(() => {
    if (!selected) {
      document.body.style.overflow = ''
      return
    }

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selected])

  const teachers = members.filter((member) => member.section === 'teacher')
  const students = members.filter((member) => member.section === 'student')
  const heroImage =
    findSafeResourceUrl(page.referencePresentation?.legacyHeroImageUrl) || '/campus-hero.webp'

  const safeEmailHref = safeMailtoHref(selected?.email)
  const safePortfolioHref = findSafeHref(selected?.portfolio)
  const safeLinkedinHref = findSafeHref(selected?.linkedin)
  const safeGithubHref = findSafeHref(selected?.github)
  const contributions = selected?.contributions || []
  const hasFooterLinks = Boolean(
    safeEmailHref || safePortfolioHref || safeLinkedinHref || safeGithubHref,
  )

  return (
    <article className="min-h-screen bg-slate-50 transition-colors duration-300">
      <PageHero
        title="Meet The"
        accentTitle="Core Team"
        description={
          page.referencePresentation?.subtitle ||
          page.summary ||
          'The talented engineers, faculty mentors, and coordinators behind the MSIT digital experience. Click on any member to explore their contributions, roles, and socials.'
        }
        breadcrumbs={[{ label: 'Meet the Team' }]}
        heroImage={heroImage}
        heroImageAlt={
          page.referencePresentation?.heroImageAlt || 'MSIT Core Development Team and Academic Staff'
        }
      />

      {members.length === 0 ? (
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-sm text-slate-600 shadow-sm">
            Team member profiles have not been published yet.
          </div>
        </section>
      ) : null}

      {teachers.length > 0 ? (
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-primary font-black tracking-[0.2em] text-xs uppercase mb-3 block">
              Guidance &amp; Compliance
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
              Faculty Coordinators
            </h2>
            <p className="text-slate-500 text-sm mt-3 font-semibold">
              Distinguished professors providing core oversight, requirements management, and
              academic compliance for the project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {teachers.map((member, index) => (
              <button
                type="button"
                key={member.id || member.memberKey || `${member.name}-${index}`}
                onClick={() => setSelected(member)}
                className="w-full text-left bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-row gap-4 sm:gap-6 items-center"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 ring-2 ring-slate-100">
                  <CmsImage
                    legacyUrl={safeAvatarUrl(member.img)}
                    alt={member.name}
                    onError={handleAvatarError}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block px-2 py-0.5 bg-blue-50 text-primary text-[10px] font-black uppercase tracking-wider rounded mb-1">
                    {member.department}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                    {member.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-semibold line-clamp-2 mt-0.5">
                    {member.role}
                  </p>
                  <span className="text-primary text-xs font-bold mt-2 sm:mt-3 inline-flex items-center gap-1">
                    View Profile{' '}
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {students.length > 0 ? (
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 border-t border-slate-200">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-blue-600 font-black tracking-[0.2em] text-xs uppercase mb-3 block">
              Engineering &amp; Design
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
              Student Developers
            </h2>
            <p className="text-slate-500 text-sm mt-3 font-semibold">
              Core students from Computer Science &amp; Information Technology engineering batches
              building and optimizing the platform.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {students.map((member, index) => (
              <button
                type="button"
                key={member.id || member.memberKey || `${member.name}-${index}`}
                onClick={() => setSelected(member)}
                className="w-full text-left bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-4 items-center mb-4 sm:mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 ring-2 ring-slate-100">
                      <CmsImage
                        legacyUrl={safeAvatarUrl(member.img)}
                        alt={member.name}
                        onError={handleAvatarError}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider rounded mb-1">
                        {member.department}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors truncate">
                        {member.name}
                      </h3>
                      <p className="text-slate-500 text-xs font-semibold line-clamp-2">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed line-clamp-3 mb-5 sm:mb-6">
                    {member.bio}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-primary font-bold text-xs">
                  <span>Explore Contributions</span>
                  <span className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {selected ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 animate-fade-in">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md animate-backdrop-fade"
            onClick={() => setSelected(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-member-title"
            className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-hide rounded-3xl sm:rounded-[2rem] shadow-2xl border border-slate-200 animate-scale-in"
          >
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-slate-900 text-white p-5 sm:p-8 pt-10 sm:pt-12 relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[60px]"
                aria-hidden="true"
              />
              <div className="flex gap-4 sm:gap-6 items-center relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white/20 shadow-lg shrink-0">
                  <CmsImage
                    legacyUrl={safeAvatarUrl(selected.img)}
                    alt={selected.name}
                    onError={handleAvatarError}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block px-2.5 py-1 bg-white/10 text-white text-[10px] font-black uppercase tracking-widest rounded mb-1.5 sm:mb-2 border border-white/5">
                    {selected.department}
                  </span>
                  <h3 id="team-member-title" className="text-xl sm:text-2xl font-black truncate">
                    {selected.name}
                  </h3>
                  <p className="text-blue-300 text-xs sm:text-sm font-semibold line-clamp-2 mt-0.5">
                    {selected.role}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-6 sm:space-y-8 bg-[#f8fafc]">
              <div>
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-500" /> Professional Bio
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                  {selected.bio}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Qualification
                  </div>
                  <div className="text-xs font-extrabold text-slate-800">
                    {selected.qualifications}
                  </div>
                </div>
                <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
                    Experience / Status
                  </div>
                  <div className="text-xs font-extrabold text-slate-800">{selected.experience}</div>
                </div>
              </div>

              {contributions.length > 0 ? (
                <div>
                  <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <Star className="w-4 h-4 text-emerald-500 fill-emerald-500" /> Key Project
                    Contributions
                  </h4>
                  <ul className="space-y-3">
                    {contributions.map((item, idx) => (
                      <li
                        key={item.id || `${item.label}-${idx}`}
                        className="flex gap-2 items-start text-xs font-semibold text-slate-600"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {hasFooterLinks ? (
                <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                  {safeEmailHref ? (
                    <a
                      href={safeEmailHref}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-colors truncate"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="truncate">{selected.email}</span>
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="flex gap-3 justify-end">
                    {safePortfolioHref ? (
                      <a
                        href={safePortfolioHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center transition-colors"
                        title="Portfolio Website"
                        aria-label={`${selected.name} Portfolio Website`}
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                    ) : null}
                    {safeLinkedinHref ? (
                      <a
                        href={safeLinkedinHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-[#0077B5] hover:bg-[#005a8a] text-white rounded-xl flex items-center justify-center transition-colors"
                        title="LinkedIn Portfolio"
                        aria-label={`${selected.name} LinkedIn Profile`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    ) : null}
                    {safeGithubHref ? (
                      <a
                        href={safeGithubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 bg-slate-900 hover:bg-slate-800 text-white rounded-xl flex items-center justify-center transition-colors"
                        title="GitHub Profile"
                        aria-label={`${selected.name} GitHub Profile`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </article>
  )
}
