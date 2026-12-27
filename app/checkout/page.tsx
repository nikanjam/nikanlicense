import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CheckoutForm } from '@/components/checkout-form'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { readCart } from '@/lib/cart'
import { formatNumber } from '@/lib/format'
import { getCartDetails } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'تکمیل سفارش | نیکان لایسنس',
  description: 'اطلاعات تماس خود را وارد کنید تا سفارش شما ثبت شود.',
}

export default async function CheckoutPage() {
  const lines = (await getCartDetails(await readCart())).filter((line) => line.available)
  if (lines.length === 0) redirect('/cart')

  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-5 pt-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">تکمیل سفارش</h1>
        <p className="mt-2 text-sm text-muted">
          اطلاعات تماس‌تان را وارد کنید؛ سفارش ثبت می‌شود و برای هماهنگی پرداخت با شما تماس می‌گیریم.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <CheckoutForm />

          <aside className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24">
            <h2 className="text-base font-bold">سفارش شما</h2>
            <ul className="flex flex-col divide-y divide-line">
              {lines.map((line) => (
                <li key={line.planId} className="flex items-start justify-between gap-3 py-3 text-sm">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-semibold">{line.productName}</span>
                    <span className="text-xs leading-relaxed text-muted">{line.planLabel}</span>
                    <span className="num text-xs text-muted">تعداد: {formatNumber(line.qty)}</span>
                  </div>
                  <span className="num shrink-0 text-sm font-bold">
                    {formatNumber(line.price * line.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm text-muted">مبلغ قابل پرداخت</span>
              <span className="num text-lg font-extrabold">{formatNumber(total)} تومان</span>
            </div>

            <Link
              href="/cart"
              className="text-center text-xs font-semibold text-muted transition hover:text-foreground"
            >
              بازگشت به سبد و ویرایش اقلام
            </Link>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
