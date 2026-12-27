import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { AdminFlash } from '@/components/admin/flash'
import { ProductForm } from '@/components/admin/product-form'

export const metadata: Metadata = {
  title: 'افزودن محصول | نیکان لایسنس',
  robots: { index: false, follow: false },
}

type NewProductPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function NewProductPage({ searchParams }: NewProductPageProps) {
  const { error } = await searchParams

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin"
          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
        >
          <ArrowRight size={14} aria-hidden />
          بازگشت به محصولات
        </Link>
        <h1 className="text-2xl font-extrabold">افزودن محصول جدید</h1>
        <p className="text-sm text-muted">
          بعد از ساخت محصول، از همان صفحه پلن‌های قیمتی آن را اضافه کنید.
        </p>
      </div>

      <AdminFlash error={error} />
      <ProductForm />
    </div>
  )
}
