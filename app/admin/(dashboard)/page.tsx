import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { deleteProduct } from '@/app/actions/admin'
import { AdminFlash } from '@/components/admin/flash'
import { ConfirmSubmit } from '@/components/admin/confirm-submit'
import { formatNumber } from '@/lib/format'
import { getAdminProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'مدیریت محصولات | نیکان لایسنس',
  robots: { index: false, follow: false },
}

type AdminHomeProps = {
  searchParams: Promise<{ saved?: string; error?: string }>
}

export default async function AdminHomePage({ searchParams }: AdminHomeProps) {
  const { saved, error } = await searchParams
  const products = await getAdminProducts()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-extrabold">مدیریت محصولات</h1>
          <p className="text-sm text-muted">
            {formatNumber(products.length)} محصول ثبت شده است. مشخصات و پلن‌های هر محصول را از این‌جا مدیریت کنید.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90"
        >
          <Plus size={18} aria-hidden />
          افزودن محصول
        </Link>
      </div>

      <AdminFlash saved={saved} error={error} />

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-surface-2 text-xs text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                محصول
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                دسته‌بندی
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                پلن فعال
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                کمترین قیمت
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                ترتیب
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                وضعیت
              </th>
              <th scope="col" className="px-4 py-3 text-start font-semibold">
                عملیات
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative block size-11 shrink-0 overflow-hidden rounded-lg bg-hero-shade">
                      <Image src={product.image} alt="" fill sizes="44px" className="object-contain p-1.5" />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold">{product.name}</span>
                      <span className="text-xs text-muted" dir="ltr">
                        {product.slug}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted">{product.category}</td>
                <td className="num px-4 py-3">{formatNumber(product.plan_count)}</td>
                <td className="num px-4 py-3">
                  {product.min_price === null ? '—' : formatNumber(product.min_price)}
                </td>
                <td className="num px-4 py-3">{formatNumber(product.sort_order)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                      product.active
                        ? 'bg-accent/15 text-accent'
                        : 'bg-surface-2 text-muted'
                    }`}
                  >
                    {product.active ? 'فعال' : 'غیرفعال'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold transition hover:border-accent hover:text-accent"
                    >
                      ویرایش
                    </Link>
                    <Link
                      href={`/product/${product.slug}`}
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-accent hover:text-accent"
                    >
                      مشاهده
                    </Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={product.id} />
                      <ConfirmSubmit
                        message={`محصول «${product.name}» و همه پلن‌هایش حذف شوند؟`}
                        className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-danger hover:text-danger"
                      >
                        حذف
                      </ConfirmSubmit>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
