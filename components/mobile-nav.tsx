'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { href: '/#products', label: 'محصولات' },
  { href: '/#how', label: 'راهنمای خرید' },
  { href: '/#faq', label: 'سوال‌های پرتکرار' },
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
        className="grid size-11 place-items-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/60"
      >
        {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
      </button>

      <div
        id="mobile-nav-panel"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-background/95 px-5 py-3 shadow-xl shadow-hero-shade/20 backdrop-blur-md"
      >
        <nav aria-label="ناوبری موبایل" className="mx-auto flex max-w-6xl flex-col gap-1">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold transition hover:bg-surface-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
