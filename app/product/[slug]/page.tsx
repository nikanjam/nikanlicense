import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft, Clock, HeartHandshake, ShieldCheck } from 'lucide-react'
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

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product || !product.active) notFound()

  const products = await getStoreProducts()
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-28 pt-6 lg:pb-0">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1 text-xs text-muted">
          <Link href="/" className="transition hover:text-foreground">
            خانه
          </Link>
          <ChevronLeft size={14} aria-hidden />
          <Link href="/#products" className="transition hover:text-foreground">
            {product.category}
          </Link>
          <ChevronLeft size={14} aria-hidden />
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <div className="overflow-hidden rounded-[1.75rem] border border-line bg-hero-shade">
              <div className="relative aspect-square">
                <Image
                  src={product.image}
                  alt={`تصویر ${product.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-cover"
                />
                {product.badge && (
                  <span className="absolute start-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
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
          <section className="pt-16" aria-labelledby="related-title">
            <h2 id="related-title" className="text-xl font-extrabold sm:text-2xl">
              محصولات مشابه
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
