'use client'

import { ArrowRight, ChevronLeft, ChevronRight, Globe, Lightbulb, Target } from 'lucide-react'
import { useEffect, useState } from 'react'

import { findSafeResourceUrl } from '@/frontend/data/urls'
import { CmsLink } from '@/frontend/components/CmsLink'
import type { CmsLinkData } from '@/frontend/types'
import type { Media } from '@/payload-types'

type AdvantageFeature = {
  description: string
  icon: 'globe' | 'idea' | 'target'
  title: string
  id?: string | null
}

type AdvantageSectionData = {
  annotation?: string | null
  body: string
  cardActionLabel: string
  eyebrow: string
  features?: AdvantageFeature[] | null
  heading: string
  watermark?: string | null
}

type AdvantageSlide = CmsLinkData & {
  caption: string
  id?: string | null
  image?: Media | null | number
  legacyImageUrl?: string | null
  sourceLabel?: string | null
}

const featureIcon = (icon: AdvantageFeature['icon']) => {
  switch (icon) {
    case 'globe':
      return Globe
    case 'idea':
      return Lightbulb
    case 'target':
      return Target
  }
}

export function AdvantageSection({
  section,
  slides,
}: {
  section: AdvantageSectionData
  slides: AdvantageSlide[]
}) {
  const [currentHighlight, setCurrentHighlight] = useState(0)
  useEffect(() => {
    if (slides.length < 2) return
    const timer = window.setInterval(
      () => setCurrentHighlight((index) => (index + 1) % slides.length),
      6000,
    )
    return () => window.clearInterval(timer)
  }, [slides.length])
  if (!slides.length) return null
  const headingParts = section.heading.match(/^(.*) (\S+) (\S+)$/)
  function renderIcon(icon: AdvantageFeature['icon']) {
    const Icon = featureIcon(icon)
    return <Icon className="w-5 h-5 text-[#8C6B45]" />
  }
  return (
    <section className="py-24 bg-[#FBF9F5] text-slate-900 border-y border-stone-200/80 relative overflow-hidden">
      {/* Decorative diagonal accent matching inspiration background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F3EEE5]/60 -skew-x-12 transform translate-x-24 pointer-events-none -z-0"></div>

      {/* Upper right tracked cap watermark */}
      <div className="absolute top-12 right-12 text-[11px] font-black uppercase tracking-[0.3em] text-stone-400 hidden xl:block pointer-events-none select-none">
        {section.watermark}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading & Key Feature List */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[#8C6B45] font-black tracking-[0.25em] text-xs uppercase mb-3 block">
                {section.eyebrow}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {headingParts ? (
                  <>
                    {headingParts[1]} <br />
                    <span className="font-serif italic font-normal text-[#9E7B56]">
                      {headingParts[2]}
                    </span>{' '}
                    <br />
                    {headingParts[3]}
                  </>
                ) : (
                  section.heading
                )}
              </h2>
            </div>

            <p className="text-slate-600 text-base leading-relaxed font-medium">{section.body}</p>

            <div className="space-y-6 pt-2">
              {(section.features || []).map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-11 h-11 rounded-2xl bg-[#F2ECE1] border border-[#E4D9C8] flex items-center justify-center shrink-0 shadow-sm">
                    {renderIcon(feature.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-slate-500 font-medium text-xs md:text-sm leading-relaxed mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Stacked Overlapping Cards Carousel */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-end">
            {/* Card Stack Container */}
            <div className="relative w-full max-w-[520px] h-[480px] sm:h-[520px] flex items-center justify-start">
              {slides.map((highlight, idx) => {
                const total = slides.length
                const src =
                  findSafeResourceUrl(
                    typeof highlight.image === 'object' ? highlight.image?.url : undefined,
                  ) ||
                  findSafeResourceUrl(highlight.legacyImageUrl) ||
                  '/campus-hero.webp'
                const offset = (idx - currentHighlight + total) % total
                const isFront = offset === 0

                let transformStyle = ''
                let zIndex = 0
                let opacity = 0

                if (offset === 0) {
                  transformStyle = 'translateX(0px) scale(1)'
                  zIndex = 30
                  opacity = 1
                } else if (offset === 1) {
                  transformStyle = 'translateX(40px) scale(0.92)'
                  zIndex = 20
                  opacity = 0.9
                } else if (offset === 2) {
                  transformStyle = 'translateX(80px) scale(0.84)'
                  zIndex = 10
                  opacity = 0.75
                } else if (offset === 3) {
                  transformStyle = 'translateX(120px) scale(0.76)'
                  zIndex = 5
                  opacity = 0.5
                } else {
                  transformStyle = 'translateX(160px) scale(0.68)'
                  zIndex = 0
                  opacity = 0
                }

                return (
                  <div
                    key={highlight.id || idx}
                    onClick={() => !isFront && setCurrentHighlight(idx)}
                    style={{
                      transform: transformStyle,
                      zIndex,
                      opacity,
                    }}
                    className={`absolute left-0 top-0 w-[280px] sm:w-[340px] md:w-[370px] h-[440px] sm:h-[480px] rounded-[2.2rem] overflow-hidden shadow-2xl transition-all duration-700 ease-out border border-stone-200/60 bg-stone-950 ${
                      !isFront ? 'cursor-pointer hover:brightness-110' : ''
                    }`}
                  >
                    {/* Card Image */}
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
                      style={{ backgroundImage: 'url(' + JSON.stringify(src) + ')' }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                    {/* Content Overlay */}
                    <div className="absolute inset-0 p-7 sm:p-8 flex flex-col justify-between z-10 text-white">
                      {/* Counter / Tag */}
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold tracking-widest text-stone-200 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                          {`0${idx + 1} / 0${total}`}
                        </span>
                        <div className="h-px bg-white/30 flex-1"></div>
                      </div>

                      {/* Quote & CTA */}
                      <div>
                        <p className="text-lg sm:text-xl md:text-2xl font-semibold leading-snug text-white mb-6 drop-shadow-md">
                          &quot;{highlight.caption}&quot;
                        </p>

                        <CmsLink
                          link={highlight}
                          className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 backdrop-blur-xl border border-white/30 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-all group/btn shadow-lg"
                        >
                          <span className="w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover/btn:scale-110 transition-transform">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          <span>{section.cardActionLabel}</span>
                        </CmsLink>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Stack Navigation & Annotations Below */}
            <div className="w-full max-w-[520px] flex items-center justify-between mt-6 px-2">
              {/* Prev / Next Arrows & Pagination Dots */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    setCurrentHighlight((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  className="w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-slate-700 hover:bg-stone-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  aria-label="Previous card"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentHighlight(i)}
                      className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                        i === currentHighlight
                          ? 'bg-slate-900 w-6'
                          : 'bg-stone-300 hover:bg-stone-400 w-2'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentHighlight((prev) => (prev + 1) % slides.length)}
                  className="w-10 h-10 rounded-full bg-white border border-stone-200 shadow-sm flex items-center justify-center text-slate-700 hover:bg-stone-50 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  aria-label="Next card"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Handwritten Style Annotation */}
              <div className="hidden sm:flex items-center gap-2 text-stone-500 font-serif italic text-sm">
                <span>{section.annotation}</span>
                <svg
                  className="w-8 h-4 text-stone-400 transform rotate-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
