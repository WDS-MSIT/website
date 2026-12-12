'use client'
/* eslint-disable @next/next/no-img-element */
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Homepage } from '@/payload-types'
import { findSafeHref, findSafeResourceUrl } from '@/frontend/data/urls'

type Section = NonNullable<Homepage['alumniSection']>
type Alumnus = NonNullable<Section['profiles']>[number]

function photoUrl(profile: Alumnus) {
  const media = typeof profile.photo === 'object' && profile.photo ? profile.photo.url : undefined
  return (
    findSafeResourceUrl(media) ||
    findSafeResourceUrl(profile.legacyImageUrl) ||
    '/faculty/default-avatar.svg'
  )
}

export function AlumniSection({ section }: { section: Section }) {
  const testimonials = section.profiles || []
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [selectedAlumnus, setSelectedAlumnus] = useState<Alumnus | null>(null)
  const [isAlumniPaused, setIsAlumniPaused] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const [touchEndX, setTouchEndX] = useState<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null)
    setTouchStartX(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return
    const distance = touchStartX - touchEndX
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe) {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }
    if (isRightSwipe) {
      setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }
  }

  useEffect(() => {
    if (testimonials.length < 2 || isAlumniPaused || selectedAlumnus) return
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [testimonials.length, isAlumniPaused, selectedAlumnus])

  useEffect(() => {
    if (selectedAlumnus) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedAlumnus(null)
      }
      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [selectedAlumnus])

  if (!testimonials.length || section.reviewStatus === 'rejected') return null
  return (
    <>
      <section className="py-24 sm:py-32 bg-white border-b border-slate-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-blue-700 font-extrabold tracking-[0.25em] text-xs uppercase mb-3 block">
            {section.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 tracking-tight mb-4 leading-tight">
            {section.heading}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-2xl mx-auto mb-16 font-medium">
            {section.introduction}
          </p>

          <div
            className="relative max-w-5xl mx-auto px-2 sm:px-4"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setIsAlumniPaused(true)}
            onMouseLeave={() => setIsAlumniPaused(false)}
          >
            {/* Carousel Slides Container */}
            <div className="grid relative z-10 min-h-[420px] sm:min-h-[380px]">
              {testimonials.map((t, i) => {
                const isActive = i === currentTestimonial
                return (
                  <div
                    key={t.id || i}
                    onClick={() => setSelectedAlumnus(t)}
                    className={`col-start-1 row-start-1 transition-all duration-500 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 px-2 sm:px-6 py-6 cursor-pointer group select-none ${
                      isActive
                        ? 'opacity-100 translate-x-0 z-10 visible pointer-events-auto'
                        : 'opacity-0 translate-x-10 pointer-events-none -z-10 invisible'
                    }`}
                  >
                    {/* Alumnus Photo Card */}
                    <div className="w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72 rounded-3xl overflow-hidden shadow-xl border-4 border-white shrink-0 relative group-hover:shadow-2xl group-hover:scale-105 transition-all duration-500 bg-slate-100">
                      <img
                        src={photoUrl(t)}
                        alt={`Portrait of MSIT Alumnus ${t.name}, Class of '${t.year}`}
                        className="w-full h-full object-cover grayscale opacity-95 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          if (e.currentTarget.src.endsWith('/faculty/default-avatar.svg')) return
                          e.currentTarget.src = '/faculty/default-avatar.svg'
                        }}
                      />
                      {/* Hover Prompt Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <span className="text-white text-xs font-bold flex items-center gap-1.5 drop-shadow-md">
                          <ExternalLink className="w-3.5 h-3.5" /> View Profile &amp; Socials
                        </span>
                      </div>
                    </div>

                    {/* Testimonial Quote and Credentials */}
                    <div className="text-center md:text-left flex-grow max-w-xl relative">
                      <div className="text-hero leading-none text-blue-600/10 absolute -top-10 -left-6 md:-left-10 font-serif z-0 select-none italic pointer-events-none">
                        &ldquo;
                      </div>
                      <p className="text-lg sm:text-xl md:text-2xl font-serif text-slate-800 leading-relaxed mb-6 md:mb-8 italic opacity-95 relative z-10">
                        &ldquo;{t.quote}&rdquo;
                      </p>

                      <div className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
                        {t.name}
                        <span className="font-semibold text-slate-500 text-sm sm:text-base ml-2">
                          Class of &apos;{t.year}
                        </span>
                      </div>

                      <div className="text-blue-700 font-semibold text-sm sm:text-base tracking-tight mb-4">
                        {t.role ? `${t.role} &bull; ` : ''}
                        {t.major}
                      </div>

                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                        <span className="inline-block px-4 py-1.5 bg-slate-900 text-white text-xs font-black uppercase tracking-[0.2em] rounded-lg shadow-sm">
                          {t.company}
                        </span>

                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedAlumnus(t)
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all duration-300 shadow-2xs hover:shadow-md cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Full Profile
                        </button>

                        {t.socials?.linkedin && (
                          <a
                            href={findSafeHref(t.socials.linkedin)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-8 h-8 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center hover:opacity-90 shadow-2xs transition-transform active:scale-95"
                            title="Connect on LinkedIn"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {t.socials?.github && (
                          <a
                            href={findSafeHref(t.socials.github)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center hover:bg-black shadow-2xs transition-transform active:scale-95"
                            title="GitHub Profile"
                          >
                            <Github className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Carousel Navigation (Arrows + Dots) */}
            <div className="flex items-center justify-center gap-6 mt-12">
              <button
                onClick={() =>
                  setCurrentTestimonial(
                    (prev) => (prev - 1 + testimonials.length) % testimonials.length,
                  )
                }
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-900 text-slate-600 hover:text-white border border-slate-200 shadow-xs flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Previous alumnus"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className="group relative py-2 px-1 rounded-full transition-all duration-300"
                    aria-label={`Go to testimonial ${i + 1}`}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        i === currentTestimonial
                          ? 'bg-blue-600 w-10 shadow-xs'
                          : 'bg-slate-200 group-hover:bg-slate-300 w-2.5'
                      }`}
                    ></div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-900 text-slate-600 hover:text-white border border-slate-200 shadow-xs flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                aria-label="Next alumnus"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {selectedAlumnus && (
        <div
          className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
          onClick={() => setSelectedAlumnus(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="alumni-modal-title"
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200/90 relative my-8 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Gradient Banner */}
            <div className="h-28 bg-gradient-to-r from-primary to-primary-dark relative">
              <button
                onClick={() => setSelectedAlumnus(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition-colors backdrop-blur-md border border-white/20 cursor-pointer"
                aria-label="Close profile modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Info Container */}
            <div className="px-6 sm:px-8 pb-8 -mt-14 relative">
              {/* Avatar and Badges */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-slate-100 shrink-0">
                  <img
                    src={photoUrl(selectedAlumnus)}
                    alt={selectedAlumnus.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      if (e.currentTarget.src.endsWith('/faculty/default-avatar.svg')) return
                      e.currentTarget.src = '/faculty/default-avatar.svg'
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 bg-slate-900 text-white text-xs font-black uppercase tracking-wider rounded-lg shadow-sm">
                    {selectedAlumnus.company}
                  </span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-200/70">
                    Class of &apos;{selectedAlumnus.year}
                  </span>
                </div>
              </div>

              {/* Name & Academic Credentials */}
              <div className="mb-5">
                <h3
                  id="alumni-modal-title"
                  className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight"
                >
                  {selectedAlumnus.name}
                </h3>
                <p className="text-sm font-semibold text-blue-700 mt-0.5">
                  {selectedAlumnus.role ? `${selectedAlumnus.role} at ` : ''}
                  {selectedAlumnus.company}
                </p>
                <p className="text-xs text-slate-500 font-medium flex flex-wrap items-center gap-2 mt-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedAlumnus.major}</span>
                  <span>&bull;</span>
                  <span>
                    Batch {selectedAlumnus.batch || `Class of '20${selectedAlumnus.year}`}
                  </span>
                </p>
                {selectedAlumnus.location && (
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{selectedAlumnus.location}</span>
                  </p>
                )}
              </div>

              {/* Social Connect Buttons (Prominent) */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold text-slate-700">
                  Connect with {selectedAlumnus.name.split(' ')[0]}:
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedAlumnus.socials?.linkedin && (
                    <a
                      href={findSafeHref(selectedAlumnus.socials.linkedin)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A66C2] hover:bg-[#084e96] text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn Profile</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  )}
                  {selectedAlumnus.socials?.github && (
                    <a
                      href={findSafeHref(selectedAlumnus.socials.github)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </a>
                  )}
                  {selectedAlumnus.socials?.email && (
                    <a
                      href={findSafeHref(selectedAlumnus.socials.email)}
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold border border-slate-200 shadow-xs transition-all active:scale-95"
                    >
                      <Mail className="w-4 h-4 text-slate-500" />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Advice for Juniors (Highlighted Callout) */}
              <div className="p-5 bg-primary/5 rounded-2xl border border-primary/20 mb-5">
                <div className="flex items-center gap-2 text-blue-800 font-extrabold text-xs uppercase tracking-wider mb-2">
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                  <span>Career Advice for MSIT Juniors</span>
                </div>
                <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
                  &ldquo;{selectedAlumnus.adviceForJuniors || selectedAlumnus.quote}&rdquo;
                </p>
              </div>

              {/* Testimonial / Story */}
              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  MSIT Journey &amp; Reflection
                </h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-normal bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
                  &ldquo;{selectedAlumnus.quote}&rdquo;
                </p>
              </div>

              {/* Technical Domains & Skills */}
              {selectedAlumnus.skills && selectedAlumnus.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5">
                    Core Competencies &amp; Domains
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAlumnus.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Mentorship Note */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>MSIT Alumni Mentorship Network</span>
                <button
                  onClick={() => setSelectedAlumnus(null)}
                  className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold transition-colors cursor-pointer"
                >
                  Close Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
