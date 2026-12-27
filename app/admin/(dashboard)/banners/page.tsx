import type { Metadata } from 'next'
import { AdminFlash } from '@/components/admin/flash'
import { BannerForm } from '@/components/admin/banner-form'
import { formatNumber } from '@/lib/format'
import { getAdminBanners } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'مدیریت بنرها | نیکان لایسنس',
  robots: { index: false, follow: false },
}

type AdminBannersPageProps = {
  searchParams: Promise<{ saved?: string; error?: string }>
}

export default async function AdminBannersPage({ searchParams }: AdminBannersPageProps) {
  const { saved, error } = await searchParams
  const banners = await getAdminBanners()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-extrabold">مدیریت بنرها</h1>
        <p className="text-sm text-muted">
          {formatNumber(banners.length)} بنر ثبت شده است. بنرهای فعال به ترتیب در اسلایدر صفحه اصلی نمایش
          داده می‌شوند.
        </p>
      </div>

      <AdminFlash saved={saved} error={error} />

      <div className="flex flex-col gap-3">
        {banners.map((banner) => (
          <BannerForm key={banner.id} banner={banner} />
        ))}
        <BannerForm />
      </div>
    </div>
  )
}
