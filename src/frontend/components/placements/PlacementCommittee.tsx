'use client'

import { FileText, Linkedin, Mail, Phone, Star, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'

import { CmsImage } from '@/frontend/components/CmsImage'
import { findSafeResourceUrl } from '@/frontend/data/urls'
import { placementMemberNameKey } from '@/frontend/data/placement-member-name'
import type { Person, ReferenceContent } from '@/payload-types'

type Member = NonNullable<ReferenceContent['placementsPage']['committeeMembers']>[number]
type Coordinator = NonNullable<ReferenceContent['placementsPage']['facultyCoordinators']>[number]
type Selected = { branch?: string | null; person?: Person; role: string; name: string }

const findPerson = (name: string, people: Person[]): Person | undefined => {
  const key = placementMemberNameKey(name)
  const matches = people.filter((person) => placementMemberNameKey(person.name) === key)
  return matches.length === 1 ? matches[0] : undefined
}

export function PlacementCommittee({
  members,
  coordinators,
  people = [],
  introduction,
}: {
  members: Member[]
  coordinators: Coordinator[]
  people?: Person[]
  introduction?: string | null
}) {
  const [selected, setSelected] = useState<Selected | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const leadership = useMemo(
    () => members.filter((member) => member.group === 'leadership'),
    [members],
  )
  const conveners = useMemo(
    () => members.filter((member) => member.group !== 'leadership'),
    [members],
  )

  useEffect(() => {
    if (!selected) {
      triggerRef.current?.focus()
      return
    }
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selected])

  const open = (record: Selected, event: MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget
    setSelected(record)
  }

  const card = (record: Selected, variant: 'leadership' | 'convener' | 'coordinator') => {
    const person = record.person
    const department = person?.departments?.find((item) => typeof item === 'object')
    const departmentLabel =
      typeof department === 'object' ? department.code || department.name : record.branch
    const classes =
      variant === 'leadership'
        ? 'group cursor-pointer rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:rounded-3xl sm:p-6'
        : variant === 'convener'
          ? 'group cursor-pointer rounded-2xl border border-slate-200 bg-white p-2.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl sm:p-5'
          : 'group min-w-0 cursor-pointer rounded-lg border border-slate-100 bg-slate-50 p-2 text-center transition-all hover:border-primary/30 hover:bg-white hover:shadow-sm sm:rounded-xl sm:p-3'
    return (
      <button
        className={classes}
        key={`${record.name}-${record.role}-${record.branch || ''}`}
        onClick={(event) => open(record, event)}
        type="button"
      >
        {variant === 'leadership' ? (
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-50 sm:h-20 sm:w-20">
              {person ? (
                <CmsImage
                  alt={person.name}
                  className="h-full w-full object-cover"
                  legacyUrl={person.legacyPhotoUrl}
                  media={person.photo}
                />
              ) : null}
            </div>
            <div className="min-w-0 flex-1">
              <span className="mb-1.5 inline-block rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                {record.branch}
              </span>
              <h3 className="text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-lg">
                {record.name}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">{record.role}</p>
              <div className="mt-2 text-xs font-semibold text-primary transition-transform group-hover:translate-x-1 sm:mt-3">
                View Profile &amp; Details →
              </div>
            </div>
          </div>
        ) : variant === 'convener' ? (
          <>
            <div className="mx-auto mb-2 h-14 w-14 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-50 sm:mb-4 sm:h-20 sm:w-20">
              {person ? (
                <CmsImage
                  alt={person.name}
                  className="h-full w-full object-cover"
                  legacyUrl={person.legacyPhotoUrl}
                  media={person.photo}
                />
              ) : null}
            </div>
            <span className="mb-1 inline-block rounded bg-primary/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-primary sm:px-2.5 sm:text-[10px]">
              {departmentLabel}
            </span>
            <h3 className="line-clamp-2 text-[11px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary sm:text-base">
              {record.name}
            </h3>
            <p className="mt-0.5 text-[10px] text-slate-500 sm:text-xs">{record.role}</p>
          </>
        ) : (
          <>
            <h5 className="truncate text-[10px] font-bold text-slate-800 transition-colors group-hover:text-primary sm:text-sm">
              {record.name}
            </h5>
            <span className="mt-1 inline-block rounded bg-slate-200 px-1.5 py-0.5 text-[8px] font-bold uppercase text-slate-600">
              {record.branch}
            </span>
          </>
        )}
      </button>
    )
  }

  return (
    <>
      {introduction ? (
        <p className="mb-5 text-base leading-relaxed text-slate-600 sm:mb-8 sm:text-lg">
          {introduction}
        </p>
      ) : null}
      <div className="mb-10">
        <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
          <Star aria-hidden="true" className="h-4 w-4 fill-primary" />
          Training &amp; Placement Directorate Leadership
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-6">
          {leadership.map((member) =>
            card(
              {
                branch: member.unit,
                name: member.name,
                person: findPerson(member.name, people),
                role: member.role,
              },
              'leadership',
            ),
          )}
        </div>
      </div>
      <h3 className="mb-4 text-xs font-black uppercase tracking-widest text-slate-500">
        Committee Conveners
      </h3>
      <div className="mb-6 grid grid-cols-3 gap-2 sm:mb-8 sm:gap-6">
        {conveners.map((member) =>
          card(
            {
              branch: member.unit,
              name: member.name,
              person: findPerson(member.name, people),
              role: member.role,
            },
            'convener',
          ),
        )}
      </div>
      {coordinators.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-6">
          <h4 className="mb-3 text-center text-sm font-bold text-slate-900 sm:mb-6 sm:text-base">
            Faculty Coordinators
          </h4>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {coordinators.map((coordinator) =>
              card(
                {
                  branch: coordinator.branch,
                  name: coordinator.name,
                  person: findPerson(coordinator.name, people),
                  role: 'Faculty Coordinator',
                },
                'coordinator',
              ),
            )}
          </div>
        </div>
      ) : null}
      {selected ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" />
          <div
            aria-labelledby="placement-member-title"
            aria-modal="true"
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-[2rem]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <button
              aria-label="Close profile"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 sm:right-6 sm:top-6 sm:h-10 sm:w-10"
              onClick={() => setSelected(null)}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative border-b border-slate-200 bg-white p-5 pt-10 sm:p-8 sm:pt-12">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-slate-100 bg-slate-50 shadow-sm sm:h-20 sm:w-20">
                  {selected.person ? (
                    <CmsImage
                      alt={selected.person.name}
                      className="h-full w-full object-cover"
                      legacyUrl={selected.person.legacyPhotoUrl}
                      media={selected.person.photo}
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="mb-1.5 inline-block rounded bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {selected.branch || 'Placement Committee'}
                  </span>
                  <h3
                    className="pr-10 text-xl font-bold leading-snug text-slate-900 sm:text-2xl"
                    id="placement-member-title"
                  >
                    {selected.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs font-medium text-primary sm:text-sm">
                    {selected.role}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6 bg-slate-50 p-5 sm:space-y-8 sm:p-8">
              {selected.person?.biography ? (
                <div>
                  <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <FileText className="h-4 w-4 text-primary" />
                    Professional Bio
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {selected.person.biography}
                  </p>
                </div>
              ) : null}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Qualification
                  </div>
                  <div className="text-sm font-medium leading-snug text-slate-900">
                    {selected.person?.qualifications
                      ?.map((item) => item.qualification)
                      .join(', ') || 'N/A'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4">
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Experience / Status
                  </div>
                  <div className="text-sm font-medium leading-snug text-slate-900">
                    {selected.person?.roles
                      ?.map((item) => item.title)
                      .filter(Boolean)
                      .join(', ') || selected.role}
                  </div>
                </div>
              </div>
              {selected.person?.researchInterests?.length ? (
                <div>
                  <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Star className="h-4 w-4 fill-primary text-primary" />
                    Key Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.person.researchInterests.map((item) => (
                      <span
                        className="rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 text-xs font-medium text-primary"
                        key={item.id || item.label}
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="flex flex-col items-stretch justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
                {' '}
                <div className="flex shrink-0 flex-col gap-2">
                  {selected.person?.email ? (
                    <a
                      className="inline-flex items-center justify-center gap-2 truncate rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:px-5 sm:py-3"
                      href={`mailto:${selected.person.email}`}
                    >
                      <Mail className="h-4 w-4" />
                      {selected.person.email}
                    </a>
                  ) : null}
                  {selected.person?.phone ? (
                    <a
                      className="inline-flex items-center justify-center gap-2 truncate rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:px-5 sm:py-3"
                      href={`tel:${selected.person.phone.replace(/\s+/g, '')}`}
                    >
                      <Phone className="h-4 w-4" />
                      {selected.person.phone}
                    </a>
                  ) : null}
                </div>
                <div className="flex items-end justify-end gap-3">
                  {selected.person?.profileLinks?.flatMap((link) => {
                    const url = findSafeResourceUrl(link.url)
                    return url
                      ? [
                          <a
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                            href={url}
                            key={link.url}
                            rel="noopener noreferrer"
                            target="_blank"
                            title={link.label}
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>,
                        ]
                      : []
                  })}
                  {selected.person ? (
                    <Link
                      className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
                      href={`/people/${selected.person.slug}`}
                    >
                      Full profile
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
