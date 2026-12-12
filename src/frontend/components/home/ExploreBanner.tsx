'use client'

import { ChevronDown } from 'lucide-react'

export function ExploreBanner() {
  function explore() {
    const news = document.getElementById('news')
    if (!news) return
    window.scrollTo({
      top: window.scrollY + news.getBoundingClientRect().top - 150,
      behavior: 'smooth',
    })
  }

  return (
    <div
      id="hero-banner"
      className="absolute bottom-0 left-0 w-full bg-primary py-6 cursor-pointer hover:bg-primary/90 transition-all duration-500 z-20 flex justify-center items-center group/banner border-t border-white/5"
      role="button"
      tabIndex={0}
      onClick={explore}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          explore()
        }
      }}
    >
      <span className="text-white font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-4 group-hover/banner:translate-y-[-2px] transition-transform">
        Explore <ChevronDown className="w-5 h-5 animate-bounce text-blue-300" />
      </span>
    </div>
  )
}
