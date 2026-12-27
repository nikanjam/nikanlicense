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

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-bold">انتخاب پلن</legend>
        <div className="flex max-h-80 flex-col gap-2 overflow-y-auto pe-1 sm:max-h-[336px]">
          {plans.map((plan) => {
            const isSelected = plan.id === selected.id
            return (
              <label
                key={plan.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                  isSelected
                    ? 'border-gold bg-gold/10'
                    : 'border-line bg-surface hover:border-gold/60'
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
                    isSelected ? 'border-gold' : 'border-line'
                  }`}
                >
                  {isSelected && <span className="size-2.5 rounded-full bg-gold" />}
                </span>

                <span className="flex flex-1 flex-col gap-1">
                  <span className="text-sm font-semibold leading-6">{plan.label}</span>
                  {plan.note && <span className="text-xs text-muted">{plan.note}</span>}
                </span>

                <span className="flex shrink-0 flex-col items-end gap-0.5">
                  <span className="num text-sm font-extrabold">
                    {formatNumber(plan.price)}
                    <span className="ms-1 text-[11px] font-medium text-muted">تومان</span>
                  </span>
                  {plan.oldPrice && plan.oldPrice > plan.price && (
                    <span className="num text-[11px] text-muted line-through">
                      {formatNumber(plan.oldPrice)}
                    </span>
                  )}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted">مبلغ قابل پرداخت</span>
            <span className="num text-2xl font-extrabold">
              {formatNumber(selected.price)}{' '}
              <span className="text-sm font-medium text-muted">تومان</span>
            </span>
          </div>
          {selected.oldPrice && selected.oldPrice > selected.price && (
            <span className="num rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
              {formatNumber(Math.round((1 - selected.price / selected.oldPrice) * 100))}٪ تخفیف
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleBuy}
          disabled={pending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-4 text-base font-extrabold text-gold-ink transition hover:bg-gold/90 disabled:opacity-60"
        >
          <ShoppingBag size={20} aria-hidden />
          {pending ? 'در حال افزودن...' : 'افزودن به سبد خرید'}
        </button>

        <div className="flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-1.5">
            <Zap size={15} className="text-gold" aria-hidden />
            تحویل آنی پس از تأیید سفارش
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-gold" aria-hidden />
            ضمانت بازگشت وجه
          </span>
        </div>
      </div>
    </div>
  )
}
