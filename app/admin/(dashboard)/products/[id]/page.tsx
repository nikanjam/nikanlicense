import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { deleteProduct } from '@/app/actions/admin'
import { AdminFlash } from '@/components/admin/flash'
import { ConfirmSubmit } from '@/components/admin/confirm-submit'
import { PlanForm } from '@/components/admin/plan-forms'
import { ProductForm } from '@/components/admin/product-form'
import { formatNumber } from '@/lib/format'
import { getAdminProduct } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'ویرایش محصول | نیکان لایسنس',
  robots: { index: false, follow: false },
}

type AdminProductPageProps = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ saved?: string; error?: string }>
}

export default async function AdminProductPage({ params, searchParams }: AdminProductPageProps) {
  const { id } = await params
  const productId = Number(id)
  if (!Number.isInteger(productId) || productId <= 0) notFound()

  const [data, { saved, error }] = await Promise.all([getAdminProduct(productId), searchParams])
  if (!data) notFound()

  const { product, plans } = data

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link
            href="/admin"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
          >
            <ArrowRight size={14} aria-hidden />
            بازگشت به محصولات
          </Link>
          <h1 className="text-2xl font-extrabold">ویرایش {product.name}</h1>
          <p className="text-sm text-muted">
            {formatNumber(plans.length)} پلن ثبت شده · اسلاگ: <span dir="ltr">{product.slug}</span>
          </p>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-xs font-semibold transition hover:border-accent hover:text-accent"
        >
          <ExternalLink size={15} aria-hidden />
          مشاهده در فروشگاه
        </Link>
      </div>

      <AdminFlash saved={saved} error={error} />

      <section aria-labelledby="product-info-title" className="flex flex-col gap-3">
        <h2 id="product-info-title" className="text-base font-bold">
          مشخصات محصول
        </h2>
        <ProductForm product={product} />
      </section>

      <section aria-labelledby="plans-title" className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="plans-title" className="text-base font-bold">
            پلن‌های قیمتی
          </h2>
          <p className="text-xs text-muted">
            هر پلن همان‌طور که در صفحه محصول دیده می‌شود نمایش داده می‌شود. قیمت‌ها به تومان و بدون جداکننده وارد شوند.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {plans.map((plan) => (
            <PlanForm key={plan.id} productId={productId} plan={plan} />
          ))}
          <PlanForm productId={productId} />
        </div>
      </section>

      <section
        aria-labelledby="danger-title"
        className="flex flex-col gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-5"
      >
        <h2 id="danger-title" className="text-base font-bold text-danger">
          حذف محصول
        </h2>
        <p className="text-xs leading-relaxed text-muted">
          با حذف محصول، همه پلن‌های آن هم حذف می‌شوند و دیگر در فروشگاه نمایش داده نمی‌شود. سفارش‌های ثبت‌شده
          قبلی دست‌نخورده می‌مانند.
        </p>
        <form action={deleteProduct} className="flex">
          <input type="hidden" name="id" value={product.id} />
          <ConfirmSubmit
            message={`محصول «${product.name}» و همه پلن‌هایش برای همیشه حذف شوند؟`}
            className="rounded-xl border border-danger px-5 py-2.5 text-xs font-bold text-danger transition hover:bg-danger hover:text-background"
          >
            حذف کامل محصول
          </ConfirmSubmit>
        </form>
      </section>
    </div>
  )
}
