'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Clock3, Menu, ShieldCheck, X, Zap } from 'lucide-react'

const LINKS = [
  { href: '/#products', label: 'محصولات', hint: 'همه‌ی اشتراک‌ها' },
  { href: '/#how', label: 'راهنمای خرید', hint: 'سه قدم تا فعال‌سازی' },
  { href: '/#faq', label: 'سوال‌های پرتکرار', hint: 'پاسخ سوال‌های رایج' },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? 'بستن منو' : 'باز کردن منو'}
        className="grid size-11 place-items-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/60 hover:text-brand"
      >
        {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="card-enter absolute inset-x-0 top-full z-50 border-b border-line bg-background/95 px-5 pb-5 pt-3 shadow-2xl shadow-hero-shade/25 backdrop-blur-xl"
        >
          <nav aria-label="ناوبری موبایل" className="mx-auto flex max-w-6xl flex-col gap-2">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line/70 bg-surface px-4 py-3 transition hover:border-brand/50"
              >
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold">{link.label}</span>
                  <span className="text-xs text-muted">{link.hint}</span>
                </span>
                <ChevronLeft size={18} aria-hidden className="shrink-0 text-muted" />
              </Link>
            ))}
          </nav>

          <div className="mx-auto mt-3 flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Zap size={13} className="text-accent" aria-hidden />
              تحویل آنی
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-accent" aria-hidden />
              ضمانت بازگشت ۷۲ ساعته
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={13} className="text-accent" aria-hidden />
              پشتیبانی ۹ تا ۲۴
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
