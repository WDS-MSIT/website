import { AlumniSection } from '@/frontend/components/home/AlumniSection'
import Link from 'next/link'
import { ArrowRight, BookOpen, CheckCircle2, Code2, Cpu, Network, Users, Zap } from 'lucide-react'

import { CmsImage } from '@/frontend/components/CmsImage'
import { CmsLink, findLinkHref } from '@/frontend/components/CmsLink'
import { ExploreBanner } from '@/frontend/components/home/ExploreBanner'
import { AdvantageSection } from '@/frontend/components/home/AdvantageSection'
import { CampusGallery, type CampusGalleryItem } from '@/frontend/components/home/CampusGallery'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import type { SiteAnnouncement } from '@/frontend/data/site-navigation'
import { HomeNewsroom } from '@/frontend/components/home/HomeNewsroom'
import type { HomeStory } from '@/frontend/data/home-stories'
import type { Homepage, Programme } from '@/payload-types'

const programmeIcon = (code: string) => {
  switch (code.toUpperCase()) {
    case 'CSE':
      return Code2
    case 'IT':
      return Network
    case 'ECE':
      return Cpu
    case 'EEE':
      return Zap
    default:
      return BookOpen
  }
}

const intakeLabel = (programme: Programme): string | undefined => {
  if (!programme.intakes?.length) return undefined

  const labels = programme.intakes.map((intake) => {
    const shift =
      intake.shift === 'first'
        ? 'Morning'
        : intake.shift === 'second'
          ? 'Evening'
          : intake.shift === 'combined'
            ? 'Combined'
            : 'Seats'

    return `${intake.seats} ${shift}`
  })

  return labels.join(' + ')
}

function ProgrammesSection({
  programmes,
  section,
}: {
  programmes: Programme[]
  section: Homepage['programmesSection']
}) {
  if (!programmes.length) return null

  return (
    <section id="programs" className="py-20 bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-blue-700 font-extrabold tracking-[0.25em] text-xs uppercase mb-3 block">
            {section.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4">
            {section.heading}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {section.introduction}
          </p>
        </div>

        {/* 2x2 Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {programmes.map((programme) => {
            const IconComponent = programmeIcon(programme.code)
            const intake = programme.intakes?.reduce((sum, row) => sum + row.seats, 0)
            const accreditation = programme.accreditations?.find(
              (row) =>
                row.accreditationStatus === 'accredited' || row.accreditationStatus === 'claimed',
            )

            return (
              <Link
                href={'/programmes/' + programme.slug}
                key={programme.id}
                className={`bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between relative overflow-hidden`}
              >
                {/* Top Metadata Row */}
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 shadow-2xs border bg-primary/5 text-primary border-primary/20 group-hover:bg-primary group-hover:text-white`}
                      >
                        <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-black text-slate-400 tracking-wider block">
                          {programme.code}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {programme.establishedYear && 'Est. ' + programme.establishedYear}
                        </span>
                      </div>
                    </div>

                    {accreditation && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-primary bg-primary/5 border border-primary/20 shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {accreditation.accreditingBody}{' '}
                        {accreditation.accreditationStatus === 'accredited'
                          ? 'Accredited'
                          : 'Claimed'}
                      </span>
                    )}
                  </div>

                  {/* Program Name & Tagline */}
                  <div className="mb-3">
                    <h3
                      className={`text-xl sm:text-2xl font-bold text-slate-900 tracking-tight group-hover:text-primary transition-colors`}
                    >
                      {programme.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{programme.degree}</p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 font-normal">
                    {programme.cardDescription}
                  </p>

                  {/* Specializations / Domains */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {(programme.specializations || []).map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 bg-slate-100/90 text-slate-700 rounded-md text-[11px] font-medium border border-slate-200/70"
                      >
                        {spec.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer with Official Intake & Action */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="text-xs font-bold text-slate-800 tracking-wide block leading-tight">
                        {intake !== undefined && intake + ' Sanctioned Seats'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium block leading-tight">
                        {intakeLabel(programme)}
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors uppercase tracking-wider gap-1.5">
                    <span>Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Institution Summary & Foundation Department Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-600 font-medium">
            <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1 sm:mt-0 animate-pulse"></div>
            <span>{section.intakeSummary}</span>
          </div>
          {section.foundationLink && (
            <CmsLink
              link={section.foundationLink}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors inline-flex items-center gap-1.5 shrink-0 uppercase tracking-wider hover:underline"
            >
              <span>{section.foundationLink.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </CmsLink>
          )}
        </div>
      </div>
    </section>
  )
}

function AnnouncementLink({ announcement }: { announcement: SiteAnnouncement }) {
  if (!announcement.href) return <>{announcement.message}</>

  return (
    <a
      className="hover:text-primary transition-colors"
      href={announcement.href}
      rel={announcement.external ? 'noreferrer noopener' : undefined}
      target={announcement.external ? '_blank' : undefined}
    >
      {announcement.message}
    </a>
  )
}

export function HomeTemplate({
  announcements,
  homepage,
  programmes,
  stories,
}: {
  announcements: SiteAnnouncement[]
  homepage: Homepage
  programmes: Programme[]
  stories: HomeStory[]
}) {
  const campusTourUrl = findSafeResourceUrl(homepage.campusTour?.videoUrl)
  const campusGalleryItems: CampusGalleryItem[] = (homepage.campusTour?.gallery || []).flatMap(
    (item, index) => {
      const mediaSource = item.image && typeof item.image === 'object' ? item.image.url : undefined
      const src = findSafeResourceUrl(mediaSource || item.legacyImageUrl)
      if (!src) return []

      return [
        {
          alt:
            item.image && typeof item.image === 'object'
              ? item.image.alt || item.caption || `MSIT campus view ${index + 1}`
              : item.caption || `MSIT campus view ${index + 1}`,
          category: item.category || 'Campus',
          description: item.description || undefined,
          href: findLinkHref(item),
          id: item.id || `campus-image-${index}`,
          openInNewTab: item.openInNewTab || false,
          src,
          title: item.caption || `MSIT campus view ${index + 1}`,
        },
      ]
    },
  )
  const firstAnnouncement = announcements[0]
  return (
    <>
      <section className="relative w-full h-[100vh] min-h-[clamp(500px,80vh,700px)] flex items-center justify-center bg-slate-900 overflow-hidden">
        {/* High Priority Campus Hero Image - iOS Safari & cross-platform compatible */}
        <div className="absolute inset-0 z-0 group overflow-hidden">
          <CmsImage
            media={homepage.heroImage}
            legacyUrl={homepage.legacyHeroImageUrl}
            alt={homepage.heroImageAlt}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-[20s] ease-out group-hover:scale-105 select-none"
          />
          {/* Dark gradient overlays */}
          <div className="absolute inset-0 bg-slate-950/40 mix-blend-multiply pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-slate-900/60 pointer-events-none"></div>
        </div>

        {/* Giant Centered Text */}
        <div className="relative z-10 w-full px-6 flex flex-col items-center justify-center text-center -mt-[6vh] pointer-events-none">
          <h1
            id="hero-title"
            className="font-serif font-black tracking-[-0.04em] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/100 to-white/20 leading-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all duration-1000 ease-out select-none uppercase"
            style={{ fontSize: 'clamp(4.25rem, 20vw, 26vh)' }}
          >
            {homepage.heading}
          </h1>
          <div
            id="hero-divider"
            className="h-1.5 w-24 sm:w-32 bg-white/40 mt-8 rounded-full blur-[0.5px]"
          ></div>
        </div>

        <ExploreBanner />
      </section>

      {/* ANNOUNCEMENT TICKER */}
      <div className="bg-surface border-b border-slate-200 py-4 relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-center">
          <div className="bg-alert text-white text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-sm mr-6 shrink-0 shadow-card">
            Alert
          </div>
          <div className="text-sm font-semibold text-title truncate flex-grow tracking-tight">
            {firstAnnouncement && <AnnouncementLink announcement={firstAnnouncement} />}
          </div>
        </div>
      </div>

      <HomeNewsroom
        stories={stories}
        heading={homepage.updatesHeading}
        introduction={homepage.updatesIntroduction}
        announcements={announcements}
      />

      <AdvantageSection section={homepage.advantageSection} slides={homepage.heroSlides || []} />

      <ProgrammesSection programmes={programmes} section={homepage.programmesSection} />

      {homepage.alumniSection && <AlumniSection section={homepage.alumniSection} />}

      {homepage.campusTour && (
        <CampusGallery
          items={campusGalleryItems}
          tour={homepage.campusTour}
          videoUrl={campusTourUrl}
        />
      )}
    </>
  )
}
