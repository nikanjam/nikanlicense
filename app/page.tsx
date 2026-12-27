import Link from 'next/link'
import { ArrowLeft, Clock, Headphones, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { CanvaSpotlight } from '@/components/canva-spotlight'
import { HeroCarousel } from '@/components/hero-carousel'
import { ProductBrowser } from '@/components/product-browser'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { formatNumber } from '@/lib/format'
import { getActiveBanners, getStoreProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type HomePageProps = {
  searchParams: Promise<{ category?: string | string[] }>
}

const TRUST_ITEMS = [
  { icon: Clock, title: 'تحویل آنی', text: 'فعال‌سازی در چند دقیقه تا چند ساعت' },
  { icon: ShieldCheck, title: 'ضمانت بازگشت', text: 'تا ۷۲ ساعت پس از خرید' },
  { icon: Wallet, title: 'قیمت شفاف', text: 'بدون هزینه‌ی پنهان، به تومان' },
  { icon: Headphones, title: 'پشتیبانی واقعی', text: 'پاسخ‌گویی هر روز، ۹ صبح تا ۱۲ شب' },
]

const STEPS = [
  {
    title: 'پلن‌ات را انتخاب کن',
    text: 'مدت زمان و نوع اشتراک هر محصول را مقایسه کن و پلنی که به کارت می‌آید بردار.',
  },
  {
    title: 'سفارش را ثبت کن',
    text: 'اطلاعات تماس‌ات را وارد کن تا کارشناسان ما برای هماهنگی پرداخت با تو هماهنگ شوند.',
  },
  {
    title: 'اشتراک را تحویل بگیر',
    text: 'اشتراک روی ایمیل یا اکانت شخصی‌ات فعال می‌شود و از طریق پیام به تو اطلاع می‌دهیم.',
  },
]

const FAQS = [
  {
    question: 'تحویل اشتراک چقدر طول می‌کشد؟',
    answer:
      'سفارش‌ها معمولاً در همان روز کاری و اغلب در چند دقیقه تا چند ساعت پردازش می‌شوند. برای پلن‌های خاص که نیاز به فعال‌سازی دستی دارند، ممکن است کمی بیشتر طول بکشد.',
  },
  {
    question: 'اشتراک روی اکانت شخصی خودم فعال می‌شود؟',
    answer:
      'بله، اکثر اشتراک‌ها روی ایمیل یا اکانت شخصی خودتان فعال می‌شوند. اگر پلنی به اکانت همرسانی‌شده نیاز داشته باشد، در عنوان همان پلن ذکر شده است.',
  },
  {
    question: 'اگر اشتراک فعال نشود چه اتفاقی می‌افتد؟',
    answer:
      'اگر تا ۷۲ ساعت پس از خرید، اشتراک شما فعال نشود یا با مشکل فنی روبه‌رو شود، با هماهنگی کامل اصلاح و در صورت نیاز مبلغ بازگردانده می‌شود.',
  },
  {
    question: 'امکان تمدید اشتراک وجود دارد؟',
    answer:
      'بله، برای تمدید کافی است همان پلن را دوباره سفارش دهید تا روی اکانت شما شارژ شود.',
  },
]

export default async function HomePage({ searchParams }: HomePageProps) {
  const [params, banners, products] = await Promise.all([
    searchParams,
    getActiveBanners(),
    getStoreProducts(),
  ])
  const categories = new Set(products.map((product) => product.category))
  const canva = products.find((product) => product.slug === 'canva-pro')
  const initialCategory = typeof params.category === 'string' ? params.category : undefined

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <div className="flex min-h-screen flex-col" id="top">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5">
        <h1 className="sr-only">نیکان لایسنس؛ خرید اشتراک و اکانت اورجینال با تحویل آنی</h1>

        <section className="pt-6" aria-label="بنرهای معرفی">
          <HeroCarousel banners={banners} />
        </section>

        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="مزیت‌های خرید">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="group flex items-center gap-2.5 rounded-2xl border border-line bg-surface p-3 transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-hero-shade/10 sm:gap-3 sm:p-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition duration-300 group-hover:-rotate-6 group-hover:bg-accent group-hover:text-accent-ink sm:size-11">
                <item.icon size={18} aria-hidden />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-bold">{item.title}</span>
                <span className="text-[11px] leading-relaxed text-muted sm:text-xs">
                  {item.text}
                </span>
              </span>
            </div>
          ))}
        </section>

        {canva && <CanvaSpotlight product={canva} />}

        <section id="products" className="scroll-mt-24 pt-16" aria-labelledby="products-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <span className="eyebrow">
                <Sparkles size={13} aria-hidden />
                فروشگاه نیکان
              </span>
              <h2 id="products-title" className="text-balance text-2xl font-extrabold sm:text-3xl">
                پرفروش‌ترین اشتراک‌ها
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                {formatNumber(products.length)} محصول در {formatNumber(categories.size)} دسته‌بندی؛
                محصول یا دسته‌بندی‌ات را انتخاب کن، پلن‌ها را مقایسه کن و همان روز فعالش کن.
              </p>
            </div>
            <Link
              href="#how"
              className="hidden w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-muted transition hover:border-brand/60 hover:text-foreground sm:inline-flex"
            >
              راهنمای خرید
              <ArrowLeft size={14} aria-hidden />
            </Link>
          </div>

          <div className="mt-6">
            <ProductBrowser
              key={initialCategory ?? 'all'}
              products={products}
              initialCategory={initialCategory}
            />
          </div>
        </section>

        <section id="how" className="scroll-mt-24 pt-20" aria-labelledby="how-title">
          <span className="eyebrow">
            <Sparkles size={13} aria-hidden />
            راهنمای خرید
          </span>
          <h2 id="how-title" className="mt-2 text-balance text-2xl font-extrabold sm:text-3xl">
            خرید در سه قدم
          </h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-hero-shade/10"
              >
                <span
                  aria-hidden
                  className="num pointer-events-none absolute top-2 end-4 text-5xl font-black leading-none text-surface-2 transition-colors duration-300 group-hover:text-brand/10"
                >
                  {formatNumber(index + 1)}
                </span>
                <span className="num relative grid size-10 place-items-center rounded-xl bg-brand text-sm font-extrabold text-brand-ink shadow-lg shadow-brand/25 transition duration-300 group-hover:bg-accent group-hover:text-accent-ink">
                  {formatNumber(index + 1)}
                </span>
                <h3 className="relative mt-4 text-lg font-bold">{step.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="scroll-mt-24 pt-20" aria-labelledby="faq-title">
          <span className="eyebrow">
            <Sparkles size={13} aria-hidden />
            پرسش و پاسخ
          </span>
          <h2 id="faq-title" className="mt-2 text-balance text-2xl font-extrabold sm:text-3xl">
            سوال‌های پرتکرار
          </h2>
          <div className="mt-6 flex flex-col gap-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-brand/40 open:border-brand/60"
              >
                <summary className="cursor-pointer list-none text-sm font-bold marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span
                      aria-hidden
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-base leading-none text-muted transition group-open:rotate-45 group-open:bg-accent group-open:text-accent-ink"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <SiteFooter />
    </div>
  )
}
