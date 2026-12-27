import type { Metadata } from 'next'
import { updateOrderStatus } from '@/app/actions/admin'
import { AdminFlash } from '@/components/admin/flash'
import { formatDate, formatNumber } from '@/lib/format'
import { getAdminOrders } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'سفارش‌ها | نیکان لایسنس',
  robots: { index: false, follow: false },
}

const STATUS_LABELS: Record<string, string> = {
  new: 'جدید',
  paid: 'پرداخت‌شده',
  done: 'تحویل‌شده',
  canceled: 'لغوشده',
}

const STATUS_STYLES: Record<string, string> = {
  new: 'bg-accent/15 text-accent',
  paid: 'bg-brand text-brand-ink',
  done: 'bg-surface-2 text-foreground',
  canceled: 'bg-danger/10 text-danger',
}

type AdminOrdersPageProps = {
  searchParams: Promise<{ saved?: string; error?: string }>
}

export default async function AdminOrdersPage({ searchParams }: AdminOrdersPageProps) {
  const { saved, error } = await searchParams
  const orders = await getAdminOrders()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-extrabold">سفارش‌ها</h1>
        <p className="text-sm text-muted">
          {orders.length === 0
            ? 'هنوز سفارشی ثبت نشده است.'
            : `${formatNumber(orders.length)} سفارش اخیر. وضعیت هر سفارش را پس از پردازش به‌روزرسانی کنید.`}
        </p>
      </div>

      <AdminFlash saved={saved} error={error} />

      {orders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line px-5 py-12 text-center text-sm text-muted">
          وقتی مشتری‌ها از فروشگاه سفارش ثبت کنند، این‌جا نمایش داده می‌شوند.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.map((order) => (
            <article key={order.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="num text-base font-extrabold tracking-wider" dir="ltr">
                      {order.code}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        STATUS_STYLES[order.status] ?? 'bg-surface-2 text-muted'
                      }`}
                    >
                      {STATUS_LABELS[order.status] ?? order.status}
                    </span>
                  </div>
                  <span className="text-xs text-muted">{formatDate(order.created_at)}</span>
                </div>

                <span className="num text-sm font-extrabold">{formatNumber(order.total)} تومان</span>
              </div>

              <div className="grid gap-2 rounded-xl bg-surface-2 p-4 text-sm sm:grid-cols-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted">مشتری</span>
                  <span className="font-semibold">{order.customer_name}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted">راه ارتباطی</span>
                  <span className="font-semibold" dir="ltr">
                    {order.contact}
                  </span>
                </div>
                {order.note && (
                  <div className="flex flex-col gap-0.5 sm:col-span-2">
                    <span className="text-xs text-muted">توضیحات مشتری</span>
                    <span className="leading-relaxed">{order.note}</span>
                  </div>
                )}
              </div>

              <ul className="flex flex-col divide-y divide-line">
                {order.items.map((item, index) => (
                  <li key={index} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-semibold">{item.product_name}</span>
                      <span className="text-xs leading-relaxed text-muted">{item.plan_label}</span>
                    </div>
                    <span className="num shrink-0 text-xs text-muted">
                      {formatNumber(item.quantity)} × {formatNumber(item.price)}
                    </span>
                  </li>
                ))}
              </ul>

              <form action={updateOrderStatus} className="flex flex-wrap items-center gap-2">
                <input type="hidden" name="id" value={order.id} />
                <label htmlFor={`status-${order.id}`} className="text-xs font-semibold text-muted">
                  وضعیت سفارش
                </label>
                <select
                  id={`status-${order.id}`}
                  name="status"
                  defaultValue={order.status}
                  className="rounded-xl border border-line px-3 py-2 text-sm outline-none transition focus:border-accent"
                >
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-brand-ink transition hover:opacity-90"
                >
                  ذخیره وضعیت
                </button>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
