'use client'

import { useActionState } from 'react'
import { Loader2, Send } from 'lucide-react'
import { placeOrder, type CheckoutState } from '@/app/actions/checkout'

const initialState: CheckoutState = {}

export function CheckoutForm() {
  const [state, action, pending] = useActionState(placeOrder, initialState)

  return (
    <form action={action} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="text-base font-bold">اطلاعات تماس</h2>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="customerName" className="text-xs font-semibold text-muted">
          نام و نام خانوادگی
        </label>
        <input
          id="customerName"
          name="customerName"
          required
          minLength={3}
          maxLength={80}
          autoComplete="name"
          placeholder="مثلاً علی رضایی"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-gold"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact" className="text-xs font-semibold text-muted">
          شماره تماس یا آیدی تلگرام
        </label>
        <input
          id="contact"
          name="contact"
          required
          minLength={6}
          maxLength={120}
          placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا @username"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-gold"
        />
        <span className="text-[11px] text-muted">
          اطلاعات تحویل اشتراک از همین راه برای شما ارسال می‌شود.
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="note" className="text-xs font-semibold text-muted">
          توضیحات (اختیاری)
        </label>
        <textarea
          id="note"
          name="note"
          rows={3}
          maxLength={500}
          placeholder="مثلاً ایمیل حسابی که می‌خواهید روی آن فعال شود"
          className="w-full resize-y rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-gold"
        />
      </div>

      {state.error && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-xs font-semibold text-danger">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-4 text-base font-extrabold text-gold-ink transition hover:bg-gold/90 disabled:opacity-60"
      >
        {pending ? (
          <Loader2 size={20} className="animate-spin" aria-hidden />
        ) : (
          <Send size={18} aria-hidden />
        )}
        {pending ? 'در حال ثبت سفارش...' : 'ثبت نهایی سفارش'}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-muted">
        با ثبت سفارش، کارشناسان ما برای هماهنگی پرداخت و تحویل با شما تماس می‌گیرند.
      </p>
    </form>
  )
}
