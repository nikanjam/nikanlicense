'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, LockKeyhole } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type LoginFormProps = {
  mode: 'setup' | 'signin'
}

export function AdminLoginForm({ mode }: LoginFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const name = String(formData.get('name') ?? '').trim()

    setError(null)
    startTransition(async () => {
      const result =
        mode === 'setup'
          ? await authClient.signUp.email({ email, password, name: name || 'مدیر فروشگاه' })
          : await authClient.signIn.email({ email, password })

      if (result.error) {
        setError(
          mode === 'setup'
            ? 'ساخت حساب انجام نشد. ایمیل و رمز عبور (حداقل ۸ کاراکتر) را بررسی کنید.'
            : 'ایمیل یا رمز عبور درست نیست.',
        )
        return
      }

      router.replace('/admin')
      router.refresh()
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {mode === 'setup' && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-semibold text-muted">
            نام مدیر
          </label>
          <input
            id="name"
            name="name"
            maxLength={80}
            placeholder="مثلاً نیکان"
            className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-accent"
          />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs font-semibold text-muted">
          ایمیل
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          dir="ltr"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-accent"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-xs font-semibold text-muted">
          رمز عبور
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === 'setup' ? 'new-password' : 'current-password'}
          dir="ltr"
          className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none transition focus:border-accent"
        />
        {mode === 'setup' && (
          <span className="text-xs text-muted">حداقل ۸ کاراکتر. این حساب فقط یک بار ساخته می‌شود.</span>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-xs font-semibold text-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90 disabled:opacity-60"
      >
        {pending ? (
          <Loader2 size={18} className="animate-spin" aria-hidden />
        ) : (
          <LockKeyhole size={18} aria-hidden />
        )}
        {mode === 'setup' ? 'ساخت حساب مدیر' : 'ورود به پنل'}
      </button>
    </form>
  )
}
