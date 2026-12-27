import Link from 'next/link'
import { SignOutButton } from '@/components/admin/sign-out-button'
import { ThemeToggle } from '@/components/theme-toggle'
import { requireAdmin } from '@/lib/session'

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireAdmin()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/admin" className="text-base font-extrabold">
            نیکان <span className="text-accent">ادمین</span>
          </Link>

          <nav aria-label="ناوبری مدیریت" className="flex items-center gap-5 text-sm text-muted">
            <Link href="/admin" className="transition hover:text-foreground">
              محصولات
            </Link>
            <Link href="/admin/banners" className="transition hover:text-foreground">
              بنرها
            </Link>
            <Link href="/admin/orders" className="transition hover:text-foreground">
              سفارش‌ها
            </Link>
            <Link href="/" className="transition hover:text-foreground">
              فروشگاه
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted sm:inline" dir="ltr">
              {user.email}
            </span>
            <ThemeToggle compact />
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 py-8">{children}</main>
    </div>
  )
}
