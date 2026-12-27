import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { query } from '@/lib/db'
import { formatNumber } from '@/lib/format'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'سفارش ثبت شد | نیکان لایسنس',
  description: 'سفارش شما با موفقیت ثبت شد.',
}

type SuccessPageProps = {
  searchParams: Promise<{ code?: string }>
}

const CODE_PATTERN = /^NK-[A-Z0-9]{6}$/

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const { code } = await searchParams
  if (!code || !CODE_PATTERN.test(code)) redirect('/')

  const orders = await query<{ code: string; total: number }>(
    'select code, total from orders where code = $1 limit 1',
    [code],
  )
  const order = orders[0]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-16"
      >
        <div className="flex w-full flex-col items-center gap-5 rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
          <span className="grid size-16 place-items-center rounded-2xl bg-accent/15 text-accent">
            <CheckCircle2 size={32} aria-hidden />
          </span>

          <h1 className="text-balance text-2xl font-extrabold sm:text-3xl">
            سفارش شما ثبت شد
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            کارشناسان ما در اسرع وقت از طریق شماره تماس یا آیدی تلگرامی که وارد کرده‌اید برای
            هماهنگی پرداخت و تحویل اشتراک با شما ارتباط می‌گیرند.
          </p>

          <div className="flex flex-col items-center gap-1.5 rounded-2xl bg-surface-2 px-6 py-4">
            <span className="text-xs text-muted">کد پیگیری سفارش</span>
            <span className="num text-xl font-extrabold tracking-widest" dir="ltr">
              {code}
            </span>
            {order && (
              <span className="num mt-1 text-xs text-muted">
                مبلغ سفارش: {formatNumber(order.total)} تومان
              </span>
            )}
          </div>

          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
