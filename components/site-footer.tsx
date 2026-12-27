import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line/60 bg-hero-shade text-hero-ink">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-2.5 text-xl font-extrabold">
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-base font-black text-brand-ink">
              ن
            </span>
            نیکان <span className="text-accent">لایسنس</span>
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-hero-ink/70">
            فروشگاه اشتراک و اکانت اورجینال سرویس‌های محبوب دنیا؛ از هوش مصنوعی و ابزارهای طراحی تا
            سرگرمی و آموزش. پلن دلخواهت را انتخاب کن و همان روز فعالش کن.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="flex items-center gap-2 font-bold">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            دسترسی سریع
          </span>
          <Link href="/#products" className="text-hero-ink/70 transition hover:text-hero-ink">
            همه محصولات
          </Link>
          <Link href="/cart" className="text-hero-ink/70 transition hover:text-hero-ink">
            سبد خرید
          </Link>
          <Link href="/#how" className="text-hero-ink/70 transition hover:text-hero-ink">
            راهنمای خرید
          </Link>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="flex items-center gap-2 font-bold">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            پشتیبانی
          </span>
          <p className="text-hero-ink/70">همه روزه، ۹ صبح تا ۱۲ شب</p>
          <p className="text-hero-ink/70">پاسخ‌گویی از طریق تلگرام و واتساپ</p>
          <Link href="/admin" className="mt-2 text-xs text-hero-ink/45 transition hover:text-hero-ink">
            ورود مدیریت فروشگاه
          </Link>
        </div>
      </div>
      <div className="border-t border-hero-ink/10">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-hero-ink/50">
          تمامی قیمت‌ها به تومان است. استفاده از سرویس‌ها تابع شرایط هر ارائه‌دهنده است.
        </p>
      </div>
    </footer>
  )
}
