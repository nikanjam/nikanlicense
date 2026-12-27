import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { AdminLoginForm } from '@/components/admin/login-form'
import { countUsers } from '@/lib/queries'
import { getSessionUser } from '@/lib/session'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'ورود مدیریت | نیکان لایسنس',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage() {
  const user = await getSessionUser()
  if (user) redirect('/admin')

  const users = await countUsers()
  const mode = users === 0 ? 'setup' : 'signin'

  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <span className="grid size-11 place-items-center rounded-xl bg-brand text-lg font-black text-brand-ink">
            ن
          </span>
          <h1 className="text-xl font-extrabold">
            {mode === 'setup' ? 'راه‌اندازی پنل مدیریت' : 'ورود به پنل مدیریت'}
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            {mode === 'setup'
              ? 'اولین حسابی که بسازید، حساب مدیر فروشگاه می‌شود و پس از آن ثبت‌نام بسته خواهد شد.'
              : 'ایمیل و رمز عبور حساب مدیریت را وارد کنید.'}
          </p>
        </div>

        <AdminLoginForm mode={mode} />

        <Link href="/" className="text-center text-xs font-semibold text-muted transition hover:text-foreground">
          بازگشت به فروشگاه
        </Link>
      </div>
    </main>
  )
}
