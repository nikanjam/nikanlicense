import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChevronLeft, Clock, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { PlanPicker } from '@/components/plan-picker'
import { ProductCard } from '@/components/product-card'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { formatNumber } from '@/lib/format'
import { getProductBySlug, getStoreProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'محصول پیدا نشد | نیکان لایسنس' }
  return {
    title: `${product.name} | نیکان لایسنس`,
    description: product.tagline || product.description.slice(0, 150),
  }
}

const HIGHLIGHTS = [
  { icon: Clock, text: 'تحویل آنی پس از تأیید سفارش' },
  { icon: ShieldCheck, text: 'ضمانت بازگشت وجه تا ۷۲ ساعت' },
  { icon: HeartHandshake, text: 'پشتیبانی انسانی تا پایان دوره اشتراک' },
]

const RELATED_LIMIT = 4

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product || !product.active) notFound()

  const products = await getStoreProducts()
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  )
  const popularElsewhere = products
    .filter((item) => item.category !== product.category && item.id !== product.id)
    .sort(
      (a, b) => Number(b.featured) - Number(a.featured) || b.planCount - a.planCount,
    )
  // Fill the row with popular picks when the category doesn't have enough siblings.
  const related = [...sameCategory, ...popularElsewhere].slice(0, RELATED_LIMIT)
  const categoryHref = `/?category=${encodeURIComponent(product.category)}#products`

  return (
    <div className="flex min-h-screen flex-col" id="top">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-28 pt-6 lg:pb-0">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1 text-xs text-muted">
          <Link href="/" className="transition hover:text-foreground">
            خانه
          </Link>
          <ChevronLeft size={14} aria-hidden />
          <Link href={categoryHref} className="transition hover:text-foreground">
            {product.category}
          </Link>
          <ChevronLeft size={14} aria-hidden />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-hero-shade">
              <div className="stage-grid pointer-events-none absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(61,92,255,0.32),transparent_65%)]" />
              <div className="relative aspect-square">
                <Image
                  src={product.image}
                  alt={`تصویر ${product.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-contain p-12 drop-shadow-[0_30px_40px_rgba(5,7,15,0.55)] sm:p-16"
                />
                {product.badge && (
                  <span className="absolute start-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink shadow-lg shadow-hero-shade/30">
                    <Sparkles size={13} aria-hidden />
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            <ul className="flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5">
              {HIGHLIGHTS.map((item) => (
                <li key={item.text} className="flex items-center gap-2.5 text-sm">
                  <item.icon size={18} className="shrink-0 text-accent" aria-hidden />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <header className="flex flex-col gap-3">
              <span className="w-fit rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-muted">
                {product.category}
              </span>
              <h1 className="text-balance text-3xl font-extrabold leading-tight sm:text-4xl">
                {product.name}
              </h1>
              <p className="leading-relaxed text-muted">{product.tagline}</p>
              <p className="text-xs text-muted">
                {product.brand} · {formatNumber(product.plans.length)} پلن فعال
              </p>
            </header>

            <PlanPicker productName={product.name} plans={product.plans} />

            {product.description && (
              <section aria-labelledby="about-title" className="flex flex-col gap-2">
                <h2 id="about-title" className="text-base font-bold">
                  درباره‌ی {product.name}
                </h2>
                <p className="text-sm leading-loose text-muted">{product.description}</p>
              </section>
            )}
          </div>
        </div>

        {related.length > 0 && (
          <section className="pt-20" aria-labelledby="related-title">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-2">
                <span className="eyebrow">
                  <Sparkles size={13} aria-hidden />
                  پیشنهاد نیکان
                </span>
                <h2
                  id="related-title"
                  className="text-balance text-2xl font-extrabold sm:text-3xl"
                >
                  محصولات مشابه
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-muted">
                  اگر دنبال جایگزین یا مکمل {product.name} هستی، این‌ها را هم ببین؛ همه با تحویل
                  آنی و ضمانت بازگشت.
                </p>
              </div>
              <Link
                href="/#products"
                className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-xs font-bold text-muted transition hover:border-brand/60 hover:text-foreground"
              >
                دیدن همه محصولات
                <ArrowLeft size={14} aria-hidden />
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
              {related.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
