'use client'

import { useTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react'
import { removeFromCart, updateCartQty } from '@/app/actions/cart'
import { formatNumber } from '@/lib/format'
import type { CartLineDetail } from '@/lib/queries'

export function CartView({ lines }: { lines: CartLineDetail[] }) {
  const [pending, startTransition] = useTransition()

  const available = lines.filter((line) => line.available)
  const unavailable = lines.filter((line) => !line.available)
  const subtotal = available.reduce((sum, line) => sum + line.price * line.qty, 0)
  const count = available.reduce((sum, line) => sum + line.qty, 0)

  const changeQty = (planId: number, qty: number) => {
    startTransition(async () => {
      await updateCartQty(planId, qty)
    })
  }

  const remove = (planId: number) => {
    startTransition(async () => {
      await removeFromCart(planId)
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
      <div className="flex flex-col gap-3">
        {lines.map((line) => (
          <article
            key={line.planId}
            className={`flex gap-4 rounded-2xl border border-line bg-surface p-4 ${
              line.available ? '' : 'opacity-60'
            }`}
          >
            <Link
              href={`/product/${line.productSlug}`}
              className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-hero-shade sm:size-24"
            >
              <Image
                src={line.productImage}
                alt={line.productName}
                fill
                sizes="96px"
                className="object-contain p-2.5"
              />
            </Link>

            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <Link
                    href={`/product/${line.productSlug}`}
                    className="text-sm font-bold transition hover:text-accent sm:text-base"
                  >
                    {line.productName}
                  </Link>
                  <p className="text-xs leading-relaxed text-muted">{line.planLabel}</p>
                  {!line.available && (
                    <p className="text-xs font-semibold text-danger">
                      این پلن در حال حاضر در دسترس نیست و از سبد حذف می‌شود.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => remove(line.planId)}
                  disabled={pending}
                  aria-label={`حذف ${line.productName} از سبد خرید`}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-danger hover:text-danger disabled:opacity-50"
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 rounded-full border border-line p-1">
                  <button
                    type="button"
                    onClick={() => changeQty(line.planId, line.qty + 1)}
                    disabled={pending || line.qty >= 10}
                    aria-label="افزایش تعداد"
                    className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-foreground disabled:opacity-40"
                  >
                    <Plus size={15} aria-hidden />
                  </button>
                  <span className="num w-7 text-center text-sm font-bold">{line.qty}</span>
                  <button
                    type="button"
                    onClick={() => changeQty(line.planId, line.qty - 1)}
                    disabled={pending}
                    aria-label="کاهش تعداد"
                    className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-foreground disabled:opacity-40"
                  >
                    <Minus size={15} aria-hidden />
                  </button>
                </div>

                <span className="num text-sm font-extrabold">
                  {formatNumber(line.price * line.qty)}{' '}
                  <span className="text-xs font-medium text-muted">تومان</span>
                </span>
              </div>
            </div>
          </article>
        ))}

        {unavailable.length > 0 && (
          <button
            type="button"
            onClick={() => unavailable.forEach((line) => remove(line.planId))}
            disabled={pending}
            className="w-fit rounded-full border border-line px-4 py-2 text-xs font-semibold text-muted transition hover:border-danger hover:text-danger disabled:opacity-50"
          >
            حذف پلن‌های ناموجود از سبد
          </button>
        )}
      </div>

      <aside className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24">
        <h2 className="text-base font-bold">خلاصه سفارش</h2>
        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between text-muted">
            <dt>تعداد اقلام</dt>
            <dd className="num font-semibold text-foreground">{formatNumber(count)}</dd>
          </div>
          <div className="flex items-center justify-between text-muted">
            <dt>جمع کل</dt>
            <dd className="num font-semibold text-foreground">
              {formatNumber(subtotal)} تومان
            </dd>
          </div>
        </dl>

        {available.length > 0 ? (
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90"
          >
            ادامه و ثبت سفارش
            <ArrowLeft size={18} aria-hidden />
          </Link>
        ) : (
          <p className="rounded-xl bg-surface-2 px-4 py-3 text-xs text-muted">
            پلن‌های سبد شما فعلاً در دسترس نیستند.
          </p>
        )}

        <Link
          href="/#products"
          className="text-center text-xs font-semibold text-muted transition hover:text-foreground"
        >
          افزودن محصول دیگر
        </Link>
      </aside>
    </div>
  )
}
