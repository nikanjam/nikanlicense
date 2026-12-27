import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import type { StoreProduct } from '@/lib/queries'

export function CanvaSpotlight({ product }: { product: StoreProduct }) {
  return (
    <section
      aria-labelledby="canva-spotlight-title"
      className="relative mt-5 overflow-hidden rounded-[1.75rem] border border-line bg-hero-shade text-hero-ink"
    >
      <div className="grid sm:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 flex flex-col items-start gap-3 p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
            <Sparkles size={14} aria-hidden />
            پیشنهاد ویژه‌ی نیکان
          </span>

          <h2
            id="canva-spotlight-title"
            className="text-balance text-2xl font-extrabold leading-[1.4] sm:text-3xl"
          >
            {product.name}؛ از ایده تا انتشار، در یک اشتراک
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-hero-ink/80 sm:text-base">
            {product.tagline}
          </p>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-hero-ink/75 sm:text-sm">
            <li>قالب‌های آماده و حذف پس‌زمینه</li>
            <li>فعال‌سازی روی اکانت شخصی</li>
            <li>ضمانت ۷۲ ساعته</li>
          </ul>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={`/product/${product.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition hover:bg-accent/90"
            >
              مشاهده پلن‌های کانوا
              <ArrowLeft size={18} aria-hidden />
            </Link>
            <span className="num text-sm text-hero-ink/80">
              از {formatNumber(product.minPrice)}{' '}
              <span className="text-xs text-hero-ink/60">تومان</span>
            </span>
          </div>
        </div>

        <div className="relative order-first min-h-64 sm:order-none">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(61,92,255,0.32),transparent_65%)]" />
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 640px) 48vw, 100vw"
            className="object-contain p-8 drop-shadow-[0_26px_36px_rgba(5,7,15,0.55)] sm:p-10"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(5,7,15,0.92) 4%, rgba(5,7,15,0) 46%), linear-gradient(to left, rgba(5,7,15,0.92) 4%, rgba(5,7,15,0) 44%)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
