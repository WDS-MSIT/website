'use client'

/* eslint-disable @next/next/no-img-element */

import { Camera, Play, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { CmsLink, findLinkHref } from '@/frontend/components/CmsLink'
import type { Homepage } from '@/payload-types'

export type CampusGalleryItem = {
  alt: string
  category: string
  description?: string
  href?: string
  id: string
  openInNewTab?: boolean
  src: string
  title: string
}

type LightboxItem = { type: 'image'; item: CampusGalleryItem } | { type: 'video'; url: string }

export function CampusGallery({
  items: gallery,
  tour,
  videoUrl,
}: {
  items: CampusGalleryItem[]
  tour: NonNullable<Homepage['campusTour']>
  videoUrl?: string
}) {
  const [galleryFilter, setGalleryFilter] = useState('All')
  const [selected, setSelected] = useState<LightboxItem | null>(null)
  const openVideo =
    videoUrl && tour.cta?.primary && findLinkHref(tour.cta.primary) === '#campus-tour-video'

  useEffect(() => {
    if (!selected) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', close)
    }
  }, [selected])

  return (
    <>
      <section
        id="campus-storytelling"
        className="py-28 bg-white relative overflow-hidden border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-3">
                <Camera className="w-4 h-4" />
                <span>{tour.eyebrow}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-title tracking-tight">
                {tour.heading}
              </h2>
              <p className="text-muted text-base max-w-2xl mt-3">{tour.introduction}</p>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {['All', ...Array.from(new Set(gallery.map((item) => item.category)))].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all ${
                    galleryFilter === cat
                      ? 'bg-primary text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {gallery
              .filter((item) => galleryFilter === 'All' || item.category === galleryFilter)
              .map((item) => (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelected({ type: 'image', item })
                    }
                  }}
                  onClick={() => setSelected({ type: 'image', item })}
                  className="group relative bg-slate-900 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover border border-slate-100 cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        if (e.currentTarget.src.endsWith('/campus-hero.webp')) return
                        e.currentTarget.src = '/campus-hero.webp'
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                  <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                    <span className="inline-block px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider mb-1.5">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold leading-tight group-hover:text-blue-300 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 line-clamp-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
          </div>

          {/* Integrated Campus Tour CTA */}
          {tour.cta?.heading && (
            <div className="mt-16 flex flex-col items-center justify-center text-center p-8 md:p-12 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-[80px] opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest block mb-2 relative z-10">
                {tour.cta?.eyebrow}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 relative z-10">
                {tour.cta?.heading}
              </h3>
              <p className="text-slate-600 mb-8 max-w-lg relative z-10">{tour.cta?.body}</p>
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
                {tour.cta?.primary &&
                  (openVideo && videoUrl ? (
                    <button
                      type="button"
                      onClick={() => setSelected({ type: 'video', url: videoUrl })}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
                    >
                      <Play className="w-4 h-4" />
                      {tour.cta.primary.label}
                    </button>
                  ) : (
                    <CmsLink
                      link={tour.cta.primary}
                      className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
                    >
                      <Play className="w-4 h-4" />
                      {tour.cta.primary.label}
                    </CmsLink>
                  ))}
                {tour.cta?.secondary && (
                  <CmsLink
                    link={tour.cta.secondary}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-bold text-xs tracking-wider uppercase rounded-xl shadow-md hover:bg-slate-800 hover:shadow-lg transition-all active:scale-95"
                  >
                    <Camera className="w-4 h-4" />
                    {tour.cta.secondary.label}
                  </CmsLink>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.type === 'image' ? selected.item.title : 'Campus tour'}
          className="fixed inset-0 bg-slate-900/95 z-[100] flex flex-col items-center justify-center p-4 lg:p-12 animate-fade-in"
          onClick={() => setSelected(null)}
        >
          <button
            aria-label="Close viewer"
            className="absolute top-6 right-6 p-2.5 text-white/60 hover:text-white rounded-full transition-colors z-50 bg-black/60 border border-white/10 shadow-lg"
            onClick={() => setSelected(null)}
          >
            <X className="w-7 h-7" />
          </button>
          <div
            className="w-full max-w-5xl flex items-center justify-center bg-black/85 rounded-3xl border border-slate-700 shadow-2xl flex-col overflow-hidden relative animate-slide-up p-3 md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {selected.type === 'video' ? (
              <div className="w-full aspect-video">
                <iframe
                  className="w-full h-full rounded-2xl"
                  src={selected.url}
                  title={tour.heading || 'Campus tour'}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="flex flex-col items-center w-full">
                <img
                  src={selected.item.src}
                  alt={selected.item.alt}
                  className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl mb-4"
                />
                <div className="text-center px-4 pb-2">
                  <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-[10px] font-extrabold uppercase tracking-widest rounded-md mb-2 border border-blue-400/20">
                    Authentic MSIT Campus
                  </div>
                  <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight mb-1">
                    {selected.item.title}
                  </h3>
                  <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                    {selected.item.description}
                  </p>
                  {selected.item.href && (
                    <a
                      className="text-blue-300 underline"
                      href={selected.item.href}
                      target={selected.item.openInNewTab ? '_blank' : undefined}
                      rel={selected.item.openInNewTab ? 'noopener noreferrer' : undefined}
                    >
                      Explore this story
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
