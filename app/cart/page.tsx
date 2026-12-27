import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { CartView } from '@/components/cart-view'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { readCart } from '@/lib/cart'
import { getCartDetails } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'سبد خرید | نیکان لایسنس',
  description: 'سبد خرید اشتراک‌های نیکان لایسنس',
}

export default async function CartPage() {
  const lines = await getCartDetails(await readCart())

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">سبد خرید</h1>

        {lines.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-line px-6 py-16 text-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-surface-2 text-muted">
              <ShoppingBag size={28} aria-hidden />
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="text-base font-bold">سبد خرید شما خالی است</p>
              <p className="text-sm text-muted">
                از میان پرفروش‌ترین اشتراک‌ها یک پلن انتخاب کنید و به سبد اضافه کنید.
              </p>
            </div>
            <Link
              href="/#products"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90"
            >
              دیدن محصولات
              <ArrowLeft size={18} aria-hidden />
            </Link>
          </div>
        ) : (
          <div className="mt-6">
            <CartView lines={lines} />
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
