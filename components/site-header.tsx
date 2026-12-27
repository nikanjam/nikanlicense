import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { MobileNav } from '@/components/mobile-nav'
import { readCart } from '@/lib/cart'

export async function SiteHeader() {
  const lines = await readCart()
  const count = lines.reduce((total, line) => total + line.qty, 0)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="نیکان لایسنس، صفحه اصلی">
          <span className="grid size-10 place-items-center rounded-xl bg-brand text-lg font-black text-gold">
            ن
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold">
              نیکان <span className="text-gold">لایسنس</span>
            </span>
            <span className="mt-1 text-xs text-muted">اشتراک اورجینال، تحویل آنی</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 text-sm font-medium text-muted md:flex"
          aria-label="ناوبری اصلی"
        >
          <Link href="/#products" className="transition hover:text-foreground">
            محصولات
          </Link>
          <Link href="/#how" className="transition hover:text-foreground">
            راهنمای خرید
          </Link>
          <Link href="/#faq" className="transition hover:text-foreground">
            سوال‌های پرتکرار
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            aria-label={`سبد خرید، ${count} قلم`}
            className="relative grid size-11 place-items-center rounded-full border border-line bg-surface text-foreground transition hover:border-gold"
          >
            <ShoppingBag size={20} aria-hidden />
            {count > 0 && (
              <span className="num absolute -top-1 -start-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-xs font-bold text-gold-ink">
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
