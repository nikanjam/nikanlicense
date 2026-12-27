import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-brand text-brand-ink">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <span className="text-xl font-extrabold">
            نیکان <span className="text-gold">لایسنس</span>
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-brand-ink/75">
            فروشگاه اشتراک و اکانت اورجینال سرویس‌های محبوب دنیا؛ از هوش مصنوعی و ابزارهای طراحی تا
            سرگرمی و آموزش. پلن دلخواهت را انتخاب کن و همان روز فعالش کن.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="font-bold text-gold">دسترسی سریع</span>
          <Link href="/#products" className="text-brand-ink/80 transition hover:text-brand-ink">
            همه محصولات
          </Link>
          <Link href="/cart" className="text-brand-ink/80 transition hover:text-brand-ink">
            سبد خرید
          </Link>
          <Link href="/#how" className="text-brand-ink/80 transition hover:text-brand-ink">
            راهنمای خرید
          </Link>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <span className="font-bold text-gold">پشتیبانی</span>
          <p className="text-brand-ink/80">همه روزه، ۹ صبح تا ۱۲ شب</p>
          <p className="text-brand-ink/80">پاسخ‌گویی از طریق تلگرام و واتساپ</p>
          <Link href="/admin" className="mt-2 text-xs text-brand-ink/50 transition hover:text-brand-ink">
            ورود مدیریت فروشگاه
          </Link>
        </div>
      </div>
      <div className="border-t border-brand-ink/10">
        <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-brand-ink/55">
          تمامی قیمت‌ها به تومان است. استفاده از سرویس‌ها تابع شرایط هر ارائه‌دهنده است.
        </p>
      </div>
    </footer>
  )
}
