import Link from 'next/link'
import { Headphones, ShieldCheck, ShoppingBag, Zap } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { MobileNav } from '@/components/mobile-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { readCart } from '@/lib/cart'
import { formatNumber } from '@/lib/format'

const NAV_LINKS = [
  { href: '/#products', label: 'محصولات' },
  { href: '/#how', label: 'راهنمای خرید' },
  { href: '/#faq', label: 'سوال‌های پرتکرار' },
]

export async function SiteHeader() {
  const lines = await readCart()
  const count = lines.reduce((total, line) => total + line.qty, 0)

  return (
    <>
      <div className="border-b border-hero-ink/10 bg-hero-shade text-hero-ink">
        <div className="mx-auto flex h-9 w-full max-w-6xl items-center justify-between gap-4 px-5 text-[11px] font-medium sm:text-xs">
          <span className="inline-flex items-center gap-1.5">
            <Zap size={13} className="text-accent" aria-hidden />
            تحویل آنی پس از تأیید سفارش
          </span>
          <span className="inline-flex items-center gap-1.5 sm:hidden">
            <ShieldCheck size={13} className="text-accent" aria-hidden />
            ضمانت بازگشت ۷۲ ساعته
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <ShieldCheck size={13} className="text-accent" aria-hidden />
            ضمانت بازگشت وجه تا ۷۲ ساعت
          </span>
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Headphones size={13} className="text-accent" aria-hidden />
            پشتیبانی هر روز، ۹ صبح تا ۱۲ شب
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
          <BrandLogo />

          <nav
            className="hidden items-center gap-1 rounded-full border border-line bg-surface/80 p-1 text-sm font-semibold text-muted md:flex"
            aria-label="ناوبری اصلی"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-1.5 transition hover:bg-surface-2 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/cart"
              aria-label={`سبد خرید، ${formatNumber(count)} قلم`}
              className="relative inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-bold text-foreground transition hover:border-brand/60 hover:text-brand sm:px-4"
            >
              <span className="relative grid place-items-center">
                <ShoppingBag size={19} aria-hidden />
                {count > 0 && (
                  <span className="num absolute -start-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold leading-none text-accent-ink shadow-md shadow-accent/30">
                    {formatNumber(count)}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline">سبد خرید</span>
            </Link>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  )
}
