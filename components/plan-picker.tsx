'use client'

import { useMemo, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  CalendarDays,
  Check,
  Code2,
  Coins,
  HardDrive,
  MonitorSmartphone,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react'
import { addToCart } from '@/app/actions/cart'
import { formatNumber } from '@/lib/format'
import {
  buildPlanGrouping,
  parsePlans,
  type PlanIconKey,
  type PlanView,
} from '@/lib/plan-facets'
import type { Plan } from '@/lib/queries'

type PlanPickerProps = {
  productName: string
  plans: Plan[]
}

const PLAN_ICONS: Record<PlanIconKey, typeof Sparkles> = {
  exclusive: UserCheck,
  shared: Users,
  storage: HardDrive,
  api: Code2,
  device: MonitorSmartphone,
  coins: Coins,
  package: Package,
  instant: Zap,
  default: Sparkles,
}

function PlanTitle({ view }: { view: PlanView }) {
  if (view.traits.length === 0) return null
  return (
    <span className="block text-sm font-extrabold leading-6 text-pretty">
      {view.traits.map((trait, index) => (
        <span key={trait}>
          {index > 0 && <span className="mx-1 text-muted/60">·</span>}
          <bdi>{trait}</bdi>
        </span>
      ))}
    </span>
  )
}

export function PlanPicker({ productName, plans }: PlanPickerProps) {
  const router = useRouter()
  const views = useMemo(() => parsePlans(plans), [plans])
  const grouping = useMemo(() => buildPlanGrouping(views), [views])
  const [selectedId, setSelectedId] = useState<number | null>(plans[0]?.id ?? null)
  const [groupKey, setGroupKey] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const activeGroup =
    grouping?.groups.find((group) => group.key === groupKey) ??
    grouping?.groups.find((group) => group.plans.some((view) => view.plan.id === selectedId)) ??
    grouping?.groups[0] ??
    null

  const visible = activeGroup ? activeGroup.plans : views
  const selectedView = visible.find((view) => view.plan.id === selectedId) ?? visible[0] ?? null

  if (!selectedView) {
    return (
      <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-sm text-muted">
        فعلاً پلنی برای {productName} ثبت نشده است. به‌زودی برمی‌گردد.
      </p>
    )
  }

  const selected = selectedView.plan
  const SelectedIcon = PLAN_ICONS[selectedView.icon]
  const cheapestId = visible.reduce(
    (cheapest, view) => (view.plan.price < cheapest.plan.price ? view : cheapest),
    visible[0],
  ).plan.id

  const handleBuy = () => {
    startTransition(async () => {
      await addToCart(selected.id)
      router.push('/cart')
    })
  }

  const handleSelectGroup = (key: string, firstPlanId: number) => {
    setGroupKey(key)
    setSelectedId(firstPlanId)
  }

  const discountPercent =
    selected.oldPrice && selected.oldPrice > selected.price
      ? Math.round((1 - selected.price / selected.oldPrice) * 100)
      : null

  const summaryParts = [selectedView.tier, selectedView.durationLabel, ...selectedView.traits].filter(
    (part): part is string => Boolean(part),
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="z-10 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-24 lg:shadow-xl lg:shadow-hero-shade/15">
        <div className="flex items-center gap-3 rounded-xl border border-brand/20 bg-brand/5 p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-brand-ink">
            <SelectedIcon size={19} aria-hidden />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[11px] text-muted">پلن انتخابی</span>
            <span className="truncate text-sm font-bold">
              {summaryParts.map((part, index) => (
                <span key={`${part}-${index}`}>
                  {index > 0 && <span className="mx-1.5 text-muted">/</span>}
                  <bdi>{part}</bdi>
                </span>
              ))}
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="flex flex-col gap-0.5">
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

      <fieldset className="flex min-w-0 flex-col gap-4">
        <legend className="sr-only">انتخاب پلن {productName}</legend>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <span className="eyebrow">
              <Sparkles size={13} aria-hidden />
              انتخاب نوع اشتراک
            </span>
            <h2 className="text-balance text-xl font-extrabold">پلن مناسب خودت را بساز</h2>
          </div>
          <span className="text-xs font-medium text-muted">
            {formatNumber(plans.length)} پلن فعال
          </span>
        </div>

        {grouping && (
          <div
            role="group"
            aria-label={grouping.label}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {grouping.groups.map((group) => {
              const active = activeGroup?.key === group.key
              return (
                <button
                  key={group.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectGroup(group.key, group.plans[0].plan.id)}
                  className={`flex shrink-0 flex-col items-start gap-0.5 rounded-2xl border px-4 py-2.5 text-start transition ${
                    active
                      ? 'border-brand bg-brand text-brand-ink shadow-lg shadow-brand/25'
                      : 'border-line bg-surface text-foreground hover:-translate-y-0.5 hover:border-brand/55'
                  }`}
                >
                  <span className="text-sm font-extrabold" dir="auto">
                    {group.label}
                  </span>
                  <span
                    className={`num text-[11px] font-medium ${
                      active ? 'text-brand-ink/75' : 'text-muted'
                    }`}
                  >
                    از {formatNumber(group.minPrice)} تومان
                  </span>
                </button>
              )
            })}
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          {visible.map((view) => {
            const isSelected = view.plan.id === selected.id
            const isCheapest = visible.length > 1 && view.plan.id === cheapestId
            const Icon = PLAN_ICONS[view.icon]
            const hasDiscount = Boolean(view.plan.oldPrice && view.plan.oldPrice > view.plan.price)
            return (
              <label
                key={view.plan.id}
                className={`group/tile relative flex min-w-0 cursor-pointer flex-col gap-3 rounded-2xl border p-4 transition focus-within:ring-2 focus-within:ring-ring/60 focus-within:ring-offset-2 focus-within:ring-offset-background ${
                  isSelected
                    ? 'border-brand bg-brand/5 shadow-lg shadow-brand/15 ring-1 ring-brand/45'
                    : 'border-line bg-surface hover:-translate-y-0.5 hover:border-brand/55 hover:shadow-md hover:shadow-hero-shade/10'
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={view.plan.id}
                  checked={isSelected}
                  onChange={() => setSelectedId(view.plan.id)}
                  className="sr-only"
                />

                <span className="flex items-start justify-between gap-2">
                  <span className="flex flex-wrap items-center gap-1.5">
                    {view.durationLabel && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2.5 py-1 text-[11px] font-extrabold leading-4 text-accent">
                        <CalendarDays size={13} aria-hidden />
                        {view.durationLabel}
                      </span>
                    )}
                    {view.tier && (
                      <span
                        dir="ltr"
                        className="rounded-full bg-brand/12 px-2.5 py-1 font-mono text-[11px] font-bold leading-4 text-brand"
                      >
                        {view.tier}
                      </span>
                    )}
                    {isCheapest && (
                      <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-bold leading-4 text-muted">
                        کم‌هزینه‌ترین
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden
                    className={`grid size-6 shrink-0 place-items-center rounded-full border-2 transition ${
                      isSelected
                        ? 'scale-105 border-brand bg-brand text-brand-ink'
                        : 'border-line bg-surface text-transparent group-hover/tile:border-brand/50'
                    }`}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                </span>

                <span className="flex items-start gap-2.5">
                  <span
                    aria-hidden
                    className={`grid size-9 shrink-0 place-items-center rounded-xl transition ${
                      isSelected ? 'bg-brand text-brand-ink' : 'bg-surface-2 text-brand'
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1.5">
                    <PlanTitle view={view} />
                    {view.chips.length > 0 && (
                      <span className="flex flex-wrap gap-1">
                        {view.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-line bg-surface-2/60 px-1.5 py-0.5 text-[11px] leading-5 text-muted"
                          >
                            <bdi>{chip}</bdi>
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                </span>

                <span className="mt-auto flex items-end justify-between gap-2 border-t border-line/80 pt-3">
                  <span className="num text-base font-extrabold">
                    {formatNumber(view.plan.price)}
                    <span className="ms-1 text-[11px] font-medium text-muted">تومان</span>
                  </span>
                  <span className="num flex flex-col items-end text-[11px] leading-5 text-muted">
                    {view.monthlyPrice !== null && (
                      <span>ماهی {formatNumber(view.monthlyPrice)}</span>
                    )}
                    {hasDiscount && (
                      <span className="line-through">
                        {formatNumber(view.plan.oldPrice as number)}
                      </span>
                    )}
                  </span>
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
