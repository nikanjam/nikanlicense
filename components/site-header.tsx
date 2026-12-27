import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { MobileNav } from '@/components/mobile-nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { readCart } from '@/lib/cart'

export async function SiteHeader() {
  const lines = await readCart()
  const count = lines.reduce((total, line) => total + line.qty, 0)

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="نیکان لایسنس، صفحه اصلی">
          <span className="grid size-10 place-items-center rounded-2xl bg-brand text-lg font-black text-brand-ink shadow-lg shadow-brand/25">
            ن
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold">
              نیکان <span className="text-accent">لایسنس</span>
            </span>
            <span className="mt-1 text-xs text-muted">اشتراک اورجینال، تحویل آنی</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/80 p-1 text-sm font-semibold text-muted md:flex"
          aria-label="ناوبری اصلی"
        >
          <Link
            href="/#products"
            className="rounded-full px-4 py-1.5 transition hover:bg-surface-2 hover:text-foreground"
          >
            محصولات
          </Link>
          <Link
            href="/#how"
            className="rounded-full px-4 py-1.5 transition hover:bg-surface-2 hover:text-foreground"
          >
            راهنمای خرید
          </Link>
          <Link
            href="/#faq"
            className="rounded-full px-4 py-1.5 transition hover:bg-surface-2 hover:text-foreground"
          >
            سوال‌های پرتکرار
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/cart"
            aria-label={`سبد خرید، ${count} قلم`}
            className="relative grid size-11 place-items-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/60 hover:text-brand"
          >
            <ShoppingBag size={20} aria-hidden />
            {count > 0 && (
              <span className="num absolute -top-1 -start-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-accent-ink">
                {count}
              </span>
            )}
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
