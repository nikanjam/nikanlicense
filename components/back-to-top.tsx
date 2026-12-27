'use client'

import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex w-fit items-center gap-1.5 rounded-full border border-hero-ink/15 bg-hero-ink/5 px-3.5 py-2 text-xs font-semibold text-hero-ink/80 transition hover:border-accent/60 hover:bg-accent/10 hover:text-hero-ink"
    >
      بازگشت به بالا
      <ArrowUp size={14} aria-hidden />
    </button>
  )
}
