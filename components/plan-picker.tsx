'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { ShieldCheck, ShoppingBag, Zap } from 'lucide-react'
import { addToCart } from '@/app/actions/cart'
import { formatNumber } from '@/lib/format'
import type { Plan } from '@/lib/queries'

type PlanPickerProps = {
  productName: string
  plans: Plan[]
}

export function PlanPicker({ productName, plans }: PlanPickerProps) {
  const router = useRouter()
  const [selectedId, setSelectedId] = useState<number | null>(plans[0]?.id ?? null)
  const [pending, startTransition] = useTransition()
  const selected = plans.find((plan) => plan.id === selectedId) ?? plans[0]

  if (!selected) {
    return (
      <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-sm text-muted">
        فعلاً پلنی برای {productName} ثبت نشده است. به‌زودی برمی‌گردد.
      </p>
    )
  }

  const handleBuy = () => {
    startTransition(async () => {
      await addToCart(selected.id)
      router.push('/cart')
    })
  }

  const discountPercent =
    selected.oldPrice && selected.oldPrice > selected.price
      ? Math.round((1 - selected.price / selected.oldPrice) * 100)
      : null

  return (
    <div className="flex flex-col gap-5">
      <div className="z-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24 lg:shadow-xl lg:shadow-hero-shade/15">
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted">مبلغ قابل پرداخت</span>
            <span className="num text-2xl font-extrabold">
              {formatNumber(selected.price)}{' '}
              <span className="text-sm font-medium text-muted">تومان</span>
            </span>
          </div>
          {discountPercent !== null && (
            <span className="num rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
              {formatNumber(discountPercent)}٪ تخفیف
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleBuy}
          disabled={pending}
          className="hidden w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-base font-extrabold text-accent-ink transition hover:bg-accent/90 disabled:opacity-60 lg:inline-flex"
        >
          <ShoppingBag size={20} aria-hidden />
          {pending ? 'در حال افزودن...' : 'افزودن به سبد خرید'}
        </button>

        <div className="hidden flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between lg:flex">
          <span className="inline-flex items-center gap-1.5">
            <Zap size={15} className="text-accent" aria-hidden />
            تحویل آنی پس از تأیید سفارش
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-accent" aria-hidden />
            ضمانت بازگشت وجه
          </span>
        </div>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 flex items-baseline gap-2 text-sm font-bold">
          انتخاب پلن
          <span className="text-xs font-medium text-muted">
            {formatNumber(plans.length)} پلن فعال
          </span>
        </legend>

        <div className="flex flex-col gap-2">
          {plans.map((plan) => {
            const isSelected = plan.id === selected.id
            const hasDiscount = Boolean(plan.oldPrice && plan.oldPrice > plan.price)
            return (
              <label
                key={plan.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition focus-within:ring-2 focus-within:ring-brand/50 focus-within:ring-offset-2 focus-within:ring-offset-background ${
                  isSelected
                    ? 'border-brand bg-brand/5'
                    : 'border-line bg-surface hover:border-brand/60'
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={plan.id}
                  checked={isSelected}
                  onChange={() => setSelectedId(plan.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full border-2 transition ${
                    isSelected ? 'border-brand' : 'border-line'
                  }`}
                >
                  {isSelected && <span className="size-2.5 rounded-full bg-brand" />}
                </span>

                <span className="flex flex-1 flex-col gap-1">
                  <span className="text-sm font-semibold leading-6">{plan.label}</span>
                  {plan.note && <span className="text-[13px] leading-5 text-muted">{plan.note}</span>}
                </span>

                <span className="flex shrink-0 flex-col items-end gap-0.5">
                  <span className="num text-sm font-extrabold">
                    {formatNumber(plan.price)}
                    <span className="ms-1 text-xs font-medium text-muted">تومان</span>
                  </span>
                  {hasDiscount && (
                    <span className="num text-xs text-muted line-through">
                      {formatNumber(plan.oldPrice as number)}
                    </span>
                  )}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-surface/95 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="flex flex-col">
          <span className="text-xs text-muted">مبلغ قابل پرداخت</span>
          <span className="num text-lg font-extrabold">
            {formatNumber(selected.price)}{' '}
            <span className="text-xs font-medium text-muted">تومان</span>
          </span>
        </div>
        <button
          type="button"
          onClick={handleBuy}
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90 disabled:opacity-60"
        >
          <ShoppingBag size={18} aria-hidden />
          {pending ? 'در حال افزودن...' : 'افزودن به سبد'}
        </button>
      </div>
    </div>
  )
}
