import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react'

import { CmsImage } from '@/frontend/components/CmsImage'
import { RichTextContent } from '@/frontend/components/RichTextContent'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'
import type { Document, Society } from '@/payload-types'

const documentHref = (document: Document): string | undefined =>
  findSafeHref(document.url || document.legacyUrl)

const label = (value: string): string =>
  value.replaceAll('-', ' ').replace(/^./, (character) => character.toUpperCase())

const foundedLabel = (society: Society): string | undefined => {
  if (society.foundedOn) {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'long',
      timeZone: 'Asia/Kolkata',
    }).format(new Date(society.foundedOn))
  }
  return society.foundedYear?.toString()
}

export function SocietyTemplate({ society }: { society: Society }) {
  const documents = (society.documents || []).filter(
    (document): document is Document =>
      typeof document === 'object' && Boolean(documentHref(document)),
  )
  const founded = foundedLabel(society)
  const logo =
    findSafeResourceUrl(typeof society.logo === 'object' ? society.logo?.url : undefined) ||
    findSafeResourceUrl(society.legacyLogoUrl)
  const student = society.studentLeaders?.[0]
  const faculty = society.facultyCoordinators?.[0]
  const email = society.contact?.emails?.[0]?.email
  const website = findSafeHref(society.externalLinks?.find((link) => link.type === 'website')?.url)
  const joinHref =
    findSafeHref(society.externalLinks?.find((link) => link.type === 'form')?.url) ||
    (society.recruitment?.title ? '#recruitment' : undefined)
  const galleryCount = (society.gallery?.length || 0) + (society.legacyImages?.length || 0)
  const hasPeople = Boolean(society.facultyCoordinators?.length || society.studentLeaders?.length)
  const hasContact = Boolean(society.contact?.emails?.length || society.contact?.phone)
  const hasResources = Boolean(
    society.externalLinks?.length || documents.length || society.legacyDocuments?.length,
  )
  const hasProgramme = Boolean(
    society.programme?.upcoming?.title || society.programme?.past?.length,
  )
  const hasReferenceSections = Boolean(
    society.whatWeDo?.length ||
    society.achievements?.length ||
    society.projects?.length ||
    society.resources?.length,
  )

  return (
    <article className="min-h-screen bg-white">
      <section className="bg-slate-950 text-white pt-28 sm:pt-40 pb-16 px-4 sm:px-8 border-b border-slate-900 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Logo Emblem & Main Info */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
              {/* Monogram / Logo Box */}
              <div
                className={`w-28 h-28 sm:w-36 sm:h-36 rounded-2xl flex flex-col items-center justify-center shrink-0 shadow-2xl relative group overflow-hidden ${logo ? 'bg-white/95 p-2' : 'bg-slate-900 border-2 border-slate-800 p-2 sm:p-4'}`}
              >
                {logo ? (
                  <CmsImage
                    legacyUrl={logo}
                    alt={`${society.name} Logo`}
                    className="w-full h-full object-contain rounded-xl"
                  />
                ) : (
                  <>
                    <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 tracking-wider font-mono">
                      {society.logoSymbol || '</>'}
                    </div>
                    <span className="text-xs font-black tracking-widest text-slate-300 mt-2">
                      {society.logoText || 'MSI(T)'}
                    </span>
                  </>
                )}
              </div>

              {/* Title, Badges & Actions */}
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    {society.name}
                  </h1>
                  <span className="px-3 py-1 bg-slate-800/90 text-slate-300 border border-slate-700 rounded-md text-[11px] font-semibold uppercase tracking-wider">
                    {society.directoryCategory ||
                      (society.category !== 'unclassified' && label(society.category))}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-purple-300">
                  <span className="px-1.5 py-0.5 bg-purple-900/60 border border-purple-700/50 rounded text-xs font-mono">
                    {society.shortName}
                  </span>
                  <span>{society.tagline}</span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl font-normal">
                  {society.overview}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-3">
                  <a
                    href={joinHref}
                    aria-disabled={!joinHref}
                    target={joinHref?.startsWith('#') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-95"
                  >
                    <span>Join Our Society</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-500 rounded-xl text-xs font-bold transition-all active:scale-95"
                    >
                      <span>Visit Official Website</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Key Facts Meta Box (Matches dark right card in reference) */}
            <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800/90 rounded-2xl p-5 shadow-xl backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">
                    Established
                  </div>
                  <div className="text-white font-bold">{founded}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">
                    Department / Branch
                  </div>
                  <div className="text-white font-bold">{society.departmentScope}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">
                    Society Email
                  </div>
                  <a
                    href={email ? `mailto:${email}` : undefined}
                    className="text-blue-400 hover:underline font-bold truncate block"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">
                    Contact Number
                  </div>
                  <div className="text-white font-bold">{society.contact?.phone}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400 text-[10px] uppercase font-semibold">
                    Meeting Location
                  </div>
                  <div className="text-white font-bold">
                    {society.officeRoom || society.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
                QUICK STATS STRIP (Pill / Cards bar below hero)
               ========================================================= */}
      <div className="bg-white border-b border-slate-200 py-4 px-4 sm:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          <div className="flex items-center gap-3 px-2 py-1">
            <Calendar className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Established</div>
              <div className="text-xs font-bold text-slate-900">{founded}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <Layers className="w-5 h-5 text-blue-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                Department / Branch
              </div>
              <div className="text-xs font-bold text-slate-900 truncate">
                {society.departmentScope}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <Mail className="w-5 h-5 text-purple-600 shrink-0" />
            <div className="overflow-hidden">
              <div className="text-[10px] uppercase font-bold text-slate-400">Society Email</div>
              <div className="text-xs font-bold text-slate-900 truncate">{email}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <Users className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                Student Coordinator
              </div>
              <div className="text-xs font-bold text-slate-900 truncate">
                {student?.name}
                <span className="block text-[10px] text-slate-500 font-normal">
                  {student?.role}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <GraduationCap className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">
                Faculty Coordinator
              </div>
              <div className="text-xs font-bold text-slate-900 truncate">
                {faculty?.name}
                <span className="block text-[10px] text-slate-500 font-normal">
                  {faculty?.designation}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <Award className="w-5 h-5 text-purple-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Membership</div>
              <div className="text-xs font-bold text-slate-900">{society.membership}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {society.mission || society.vision || society.objectives?.length ? (
          <section className="mt-14 grid gap-5 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14 md:grid-cols-2">
            {society.mission ? (
              <article className="rounded-3xl bg-surface p-6">
                <h2 className="text-2xl font-bold text-title">Mission</h2>
                <p className="mt-4 leading-7 text-body">{society.mission}</p>
              </article>
            ) : null}
            {society.vision ? (
              <article className="rounded-3xl bg-surface p-6">
                <h2 className="text-2xl font-bold text-title">Vision</h2>
                <p className="mt-4 leading-7 text-body">{society.vision}</p>
              </article>
            ) : null}
            {society.objectives?.length ? (
              <article className="rounded-3xl bg-surface p-6 md:col-span-2">
                <h2 className="text-2xl font-bold text-title">Objectives</h2>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {society.objectives.map((item, index) => (
                    <li
                      className="rounded-xl bg-white p-4 text-sm leading-6 text-body"
                      key={item.id || index}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </article>
            ) : null}
          </section>
        ) : null}
      </div>

      <div className="mx-auto max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.75fr)] lg:gap-16">
          <div>
            {society.description || society.detailedAbout ? (
              <section aria-labelledby="society-about-heading" id="about">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Profile
                </p>
                <h2
                  className="mt-3 text-3xl font-bold text-title sm:text-4xl"
                  id="society-about-heading"
                >
                  About the society
                </h2>
                {society.detailedAbout ? (
                  <p className="mt-5 whitespace-pre-line text-base leading-8 text-body sm:text-lg">
                    {society.detailedAbout}
                  </p>
                ) : society.description ? (
                  <div className="mt-5 text-base leading-8 text-body sm:text-lg">
                    <RichTextContent data={society.description} />
                  </div>
                ) : null}
              </section>
            ) : null}
          </div>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              On this page
            </p>
            <nav aria-label="Society sections" className="mt-4">
              <ul className="space-y-1 text-sm font-semibold text-body">
                {society.description || society.detailedAbout ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#about"
                    >
                      About
                    </a>
                  </li>
                ) : null}
                {hasReferenceSections ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#work"
                    >
                      Work and outcomes
                    </a>
                  </li>
                ) : null}
                {hasProgramme ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#programme"
                    >
                      Programme
                    </a>
                  </li>
                ) : null}
                {hasPeople ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#people"
                    >
                      People
                    </a>
                  </li>
                ) : null}
                {hasContact || hasResources ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#connect"
                    >
                      Connect and resources
                    </a>
                  </li>
                ) : null}
                {galleryCount ? (
                  <li>
                    <a
                      className="block rounded-xl px-3 py-2 hover:bg-white hover:text-primary"
                      href="#gallery"
                    >
                      Gallery
                    </a>
                  </li>
                ) : null}
              </ul>
            </nav>
            {founded ? (
              <div className="mt-7 border-t border-slate-200 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">Founded</p>
                <p className="mt-2 font-bold text-title">{founded}</p>
              </div>
            ) : null}
          </aside>
        </div>

        {hasReferenceSections ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="work">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Society profile
            </p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Work and outcomes</h2>
            {[
              ['What we do', society.whatWeDo],
              ['Achievements', society.achievements],
              ['Projects', society.projects],
              ['Resources', society.resources],
            ].map(([heading, items]) =>
              Array.isArray(items) && items.length ? (
                <div className="mt-9" key={heading as string}>
                  <h3 className="text-xl font-bold text-title">{heading as string}</h3>
                  <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((item, index) => (
                      <article
                        className="rounded-2xl border border-slate-200 bg-surface p-5"
                        key={item.id || index}
                      >
                        <h4 className="font-bold text-title">{item.title}</h4>
                        <p className="mt-2 text-sm leading-6 text-body">{item.description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              ) : null,
            )}
          </section>
        ) : null}

        {hasProgramme ? (
          <section
            className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14"
            id="programme"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Calendar</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Society programme</h2>
            {society.programme?.upcoming?.title ? (
              <article className="mt-7 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300">Upcoming</p>
                <h3 className="mt-2 text-2xl font-bold">{society.programme.upcoming.title}</h3>
                <p className="mt-3 text-sm text-slate-300">
                  {[
                    society.programme.upcoming.date,
                    society.programme.upcoming.time,
                    society.programme.upcoming.location,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                {society.programme.upcoming.description ? (
                  <p className="mt-4 max-w-3xl leading-7 text-slate-200">
                    {society.programme.upcoming.description}
                  </p>
                ) : null}
              </article>
            ) : null}
            {society.programme?.past?.length ? (
              <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {society.programme.past.map((event, index) => (
                  <article
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                    key={event.id || index}
                  >
                    {event.legacyImageUrl ? (
                      <CmsImage
                        alt=""
                        className="h-36 w-full object-cover"
                        legacyUrl={event.legacyImageUrl}
                      />
                    ) : null}
                    <div className="p-4">
                      <h3 className="font-bold text-title">{event.title}</h3>
                      {event.date ? <p className="mt-1 text-xs text-muted">{event.date}</p> : null}
                    </div>
                  </article>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {hasPeople ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="people">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Team</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">People</h2>
            {society.facultyCoordinators?.length ? (
              <div className="mt-8">
                <h3 className="text-xl font-bold text-title">Faculty coordinators</h3>
                <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {society.facultyCoordinators.map((member, index) => (
                    <li
                      className="rounded-2xl border border-slate-200 bg-surface p-5"
                      key={member.id || index}
                    >
                      {member.legacyImageUrl ? (
                        <CmsImage
                          alt=""
                          className="mb-4 h-16 w-16 rounded-full object-cover"
                          legacyUrl={member.legacyImageUrl}
                        />
                      ) : null}
                      <p className="font-bold text-title">
                        {member.person && typeof member.person === 'object' ? (
                          <Link
                            className="hover:text-primary"
                            href={`/people/${member.person.slug}`}
                          >
                            {member.name}
                          </Link>
                        ) : (
                          member.name
                        )}
                      </p>
                      {member.role ? (
                        <p className="mt-1 text-sm font-semibold text-primary">{member.role}</p>
                      ) : null}
                      {member.designation || member.department ? (
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {[member.designation, member.department].filter(Boolean).join(' · ')}
                        </p>
                      ) : null}
                      {member.email ? (
                        <a
                          className="mt-3 block break-all text-sm font-semibold text-primary hover:underline"
                          href={`mailto:${member.email}`}
                        >
                          {member.email}
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {society.studentLeaders?.length ? (
              <div className="mt-10">
                <h3 className="text-xl font-bold text-title">Student leaders</h3>
                <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {society.studentLeaders.map((member, index) => (
                    <li
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
                      key={member.id || index}
                    >
                      {member.legacyImageUrl ? (
                        <CmsImage
                          alt=""
                          className="mb-4 h-16 w-16 rounded-full object-cover"
                          legacyUrl={member.legacyImageUrl}
                        />
                      ) : null}
                      <p className="font-bold text-title">
                        {member.person && typeof member.person === 'object' ? (
                          <Link
                            className="hover:text-primary"
                            href={`/people/${member.person.slug}`}
                          >
                            {member.name}
                          </Link>
                        ) : (
                          member.name
                        )}
                      </p>
                      {member.role ? (
                        <p className="mt-1 text-sm font-semibold text-primary">{member.role}</p>
                      ) : null}
                      {member.unit || member.department ? (
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {[member.unit, member.department].filter(Boolean).join(' · ')}
                        </p>
                      ) : null}
                      {member.email ? (
                        <a
                          className="mt-3 block break-all text-sm font-semibold text-primary hover:underline"
                          href={`mailto:${member.email}`}
                        >
                          {member.email}
                        </a>
                      ) : null}
                      {member.phone ? (
                        <a
                          className="mt-1 block text-sm text-body hover:text-primary"
                          href={`tel:${member.phone}`}
                        >
                          {member.phone}
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        ) : null}

        {society.coreTeam?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Community</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Core team</h2>
            {society.coreTeamCountLabel ? (
              <p className="mt-2 text-sm font-semibold text-muted">{society.coreTeamCountLabel}</p>
            ) : null}
            <ul className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
              {society.coreTeam.map((member, index) => (
                <li
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-surface"
                  key={member.id || index}
                >
                  {member.legacyImageUrl ? (
                    <CmsImage
                      alt=""
                      className="h-40 w-full object-cover"
                      legacyUrl={member.legacyImageUrl}
                    />
                  ) : null}
                  <p className="p-4 font-bold text-title">{member.name}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {society.recruitment?.title ? (
          <section
            id="recruitment"
            className="mt-14 rounded-3xl bg-primary p-6 text-white sm:mt-20 sm:p-10"
          >
            {society.recruitment.badge ? (
              <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                {society.recruitment.badge}
              </p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold">{society.recruitment.title}</h2>
            {society.recruitment.description ? (
              <p className="mt-4 max-w-3xl leading-7 text-white/85">
                {society.recruitment.description}
              </p>
            ) : null}
            {findSafeHref(society.recruitment.url) ? (
              <a
                className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-primary"
                href={findSafeHref(society.recruitment.url)}
              >
                {society.recruitment.isOpen ? 'Apply or enquire' : 'Learn more'}
              </a>
            ) : null}
          </section>
        ) : null}

        {society.faqs?.length ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Questions</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">
              Frequently asked questions
            </h2>
            <div className="mt-7 space-y-3">
              {society.faqs.map((item, index) => (
                <details
                  className="rounded-2xl border border-slate-200 bg-surface p-5"
                  key={item.id || index}
                >
                  <summary className="cursor-pointer font-bold text-title">{item.question}</summary>
                  <p className="mt-3 max-w-4xl leading-7 text-body">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        {hasContact || hasResources ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="connect">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Connect</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">
              Contact and resources
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {(society.contact?.emails || []).map((item, index) => (
                <a
                  className="rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                  href={`mailto:${item.email}`}
                  key={item.id || index}
                >
                  {item.email}
                </a>
              ))}
              {society.contact?.phone ? (
                <a
                  className="rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                  href={`tel:${society.contact.phone}`}
                >
                  {society.contact.phone}
                </a>
              ) : null}
              {(society.externalLinks || []).map((item, index) => {
                const href = findSafeHref(item.url)
                return href ? (
                  <a
                    className="rounded-2xl border border-slate-200 bg-surface p-5 transition hover:border-primary/30 hover:bg-white hover:shadow-card"
                    href={href}
                    key={item.id || index}
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-primary">
                      {item.type ? label(item.type) : 'Link'}
                    </span>
                    <span className="mt-2 block font-bold text-title">{item.label}</span>
                  </a>
                ) : null
              })}
              {documents.map((document) => (
                <a
                  className="rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                  href={documentHref(document)}
                  key={document.id}
                >
                  {document.title}
                </a>
              ))}
              {(society.legacyDocuments || []).map((document, index) => {
                const href = findSafeHref(document.url)
                return href ? (
                  <a
                    className="rounded-2xl border border-slate-200 bg-surface p-5 font-bold text-title transition hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-card"
                    href={href}
                    key={document.id || index}
                  >
                    {document.label}
                  </a>
                ) : null
              })}
            </div>
          </section>
        ) : null}

        {galleryCount ? (
          <section className="mt-14 border-t border-slate-200 pt-10 sm:mt-20 sm:pt-14" id="gallery">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Media</p>
            <h2 className="mt-2 text-3xl font-bold text-title sm:text-4xl">Gallery</h2>
            <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {(society.gallery || []).map((item, index) => (
                <li
                  className={`${index % 5 === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden rounded-2xl bg-slate-100`}
                  key={item.id || index}
                >
                  <figure className="h-full">
                    <CmsImage
                      alt={item.caption || society.name}
                      className="h-full min-h-44 w-full object-cover"
                      media={item.image}
                    />
                    {item.caption ? (
                      <figcaption className="p-3 text-xs text-muted">{item.caption}</figcaption>
                    ) : null}
                  </figure>
                </li>
              ))}
              {(society.legacyImages || []).map((item, index) => (
                <li
                  className={`${index % 5 === 0 ? 'col-span-2 row-span-2' : ''} overflow-hidden rounded-2xl bg-slate-100`}
                  key={item.id || index}
                >
                  <CmsImage
                    alt={`${society.name} gallery image ${index + 1}`}
                    className="h-full min-h-44 w-full object-cover"
                    legacyUrl={item.url}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
