import Link from 'next/link'
import {
  ArrowLeft,
  Clock3,
  Headphones,
  LayoutGrid,
  LockKeyhole,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { BackToTop } from '@/components/back-to-top'
import { BrandLogo } from '@/components/brand-logo'
import { formatNumber } from '@/lib/format'
import { getStoreCategories, type StoreCategory } from '@/lib/queries'

const QUICK_LINKS = [
  { href: '/#products', label: 'همه‌ی محصولات' },
  { href: '/cart', label: 'سبد خرید' },
  { href: '/#how', label: 'راهنمای خرید' },
  { href: '/#faq', label: 'سوال‌های پرتکرار' },
]

const TRUST_CHIPS = [
  { icon: Zap, label: 'تحویل آنی' },
  { icon: ShieldCheck, label: 'ضمانت بازگشت ۷۲ ساعته' },
  { icon: Headphones, label: 'پشتیبانی انسانی' },
]

export async function SiteFooter() {
  let categories: StoreCategory[] = []
  try {
    categories = await getStoreCategories()
  } catch (error) {
    console.error('Failed to load categories for footer', error)
  }

  const year = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date())

  return (
    <footer className="relative mt-24 overflow-hidden bg-hero-shade text-hero-ink">
      <div aria-hidden className="stage-grid absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-accent/70 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-balance text-xl font-extrabold sm:text-2xl">
              سوالی داری؟ تا خرید بعدی کنارتیم.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-hero-ink/70">
              پشتیبانی هر روز از ۹ صبح تا ۱۲ شب از طریق تلگرام و واتساپ پاسخ‌گوست؛ اگر پلنی به
              کارت نیامد، راهنمایی‌ات می‌کنیم.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/#how"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink transition hover:bg-accent/90"
            >
              راهنمای خرید
              <ArrowLeft size={16} aria-hidden />
            </Link>
            <Link
              href="/#faq"
              className="inline-flex items-center gap-2 rounded-full border border-hero-ink/20 bg-hero-ink/5 px-5 py-2.5 text-sm font-bold text-hero-ink transition hover:border-accent/60 hover:bg-accent/10"
            >
              سوال‌های پرتکرار
            </Link>
          </div>
        </div>

        <div className="grid gap-10 border-t border-hero-ink/10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr]">
          <div className="flex flex-col gap-4">
            <BrandLogo tone="onDark" />
            <p className="max-w-sm text-sm leading-relaxed text-hero-ink/70">
              فروشگاه اشتراک و اکانت اورجینال سرویس‌های محبوب دنیا؛ از هوش مصنوعی و ابزارهای
              طراحی تا سرگرمی و آموزش. پلن دلخواهت را انتخاب کن و همان روز فعالش کن.
            </p>
            <ul className="flex flex-wrap gap-2">
              {TRUST_CHIPS.map((chip) => (
                <li
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hero-ink/12 bg-hero-ink/5 px-3 py-1.5 text-[11px] font-semibold text-hero-ink/80"
                >
                  <chip.icon size={13} className="text-accent" aria-hidden />
                  {chip.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="flex items-center gap-2 font-bold">
              <LayoutGrid size={15} className="text-accent" aria-hidden />
              دسته‌بندی‌ها
            </span>
            {categories.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {categories.map((category) => (
                  <li key={category.name}>
                    <Link
                      href={`/?category=${encodeURIComponent(category.name)}#products`}
                      className="group/flex inline-flex items-center gap-2 text-hero-ink/70 transition hover:text-hero-ink"
                    >
                      <span className="transition group-hover/flex:text-accent">
                        {category.name}
                      </span>
                      <span className="num rounded-full bg-hero-ink/10 px-2 py-0.5 text-[11px] text-hero-ink/60">
                        {formatNumber(category.count)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-hero-ink/60">به‌زودی دسته‌بندی‌ها را اینجا می‌بینی.</p>
            )}
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="flex items-center gap-2 font-bold">
              <Zap size={15} className="text-accent" aria-hidden />
              دسترسی سریع
            </span>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-hero-ink/70 transition hover:text-hero-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <span className="flex items-center gap-2 font-bold">
              <Headphones size={15} className="text-accent" aria-hidden />
              پشتیبانی
            </span>
            <p className="inline-flex items-center gap-2 text-hero-ink/70">
              <Clock3 size={14} className="shrink-0 text-accent" aria-hidden />
              همه روزه، ۹ صبح تا ۱۲ شب
            </p>
            <p className="text-hero-ink/70">پاسخ‌گویی از طریق تلگرام و واتساپ</p>
            <p className="text-hero-ink/70">تمامی قیمت‌ها به تومان است.</p>
            <Link
              href="/admin"
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-hero-ink/15 bg-hero-ink/5 px-3 py-1.5 text-xs font-semibold text-hero-ink/70 transition hover:border-accent/60 hover:text-hero-ink"
            >
              <LockKeyhole size={13} aria-hidden />
              ورود مدیریت فروشگاه
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-hero-ink/10 py-6 text-xs text-hero-ink/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} نیکان لایسنس — استفاده از سرویس‌ها تابع شرایط هر ارائه‌دهنده است.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}
