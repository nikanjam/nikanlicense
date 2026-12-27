import Image from 'next/image'
import { deleteBanner, saveBanner } from '@/app/actions/admin'
import { ConfirmSubmit } from '@/components/admin/confirm-submit'
import type { Banner } from '@/lib/queries'

const inputClass =
  'w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none transition focus:border-accent'
const labelClass = 'text-xs font-semibold text-muted'

export function BannerForm({ banner }: { banner?: Banner }) {
  const key = banner?.id ?? 'new'

  return (
    <form
      action={saveBanner}
      className={`flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${
        banner ? 'border-line bg-surface' : 'border-accent/50 bg-accent/5'
      }`}
    >
      {banner && <input type="hidden" name="id" value={banner.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`eyebrow-${key}`} className={labelClass}>
            متن بالای عنوان
          </label>
          <input id={`eyebrow-${key}`} name="eyebrow" maxLength={80} defaultValue={banner?.eyebrow} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`cta-${key}`} className={labelClass}>
            متن دکمه
          </label>
          <input id={`cta-${key}`} name="cta" maxLength={60} defaultValue={banner?.cta ?? 'مشاهده'} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`title-${key}`} className={labelClass}>
            عنوان اصلی بنر
          </label>
          <input id={`title-${key}`} name="title" required maxLength={160} defaultValue={banner?.title} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`subtitle-${key}`} className={labelClass}>
            توضیح زیر عنوان
          </label>
          <textarea
            id={`subtitle-${key}`}
            name="subtitle"
            rows={2}
            maxLength={300}
            defaultValue={banner?.subtitle}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`image-${key}`} className={labelClass}>
            آدرس تصویر بنر
          </label>
          <div className="flex items-start gap-3">
            <input
              id={`image-${key}`}
              name="image"
              required
              maxLength={300}
              dir="ltr"
              placeholder="/banners/hero-ai.webp"
              defaultValue={banner?.image}
              className={inputClass}
            />
            {banner?.image && (
              <span className="relative block h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2">
                <Image src={banner.image} alt="" fill sizes="112px" className="object-cover" />
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`href-${key}`} className={labelClass}>
            لینک دکمه
          </label>
          <input
            id={`href-${key}`}
            name="href"
            maxLength={200}
            dir="ltr"
            placeholder="/product/canva-pro"
            defaultValue={banner?.href ?? '/'}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`sortOrder-banner-${key}`} className={labelClass}>
            ترتیب نمایش
          </label>
          <input
            id={`sortOrder-banner-${key}`}
            name="sortOrder"
            inputMode="numeric"
            dir="ltr"
            defaultValue={banner?.sortOrder ?? 0}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="active"
            defaultChecked={banner?.active ?? true}
            className="size-4 accent-[var(--accent)]"
          />
          بنر فعال است
        </label>

        <div className="flex items-center gap-2">
          {banner && (
            <ConfirmSubmit
              formAction={deleteBanner}
              message="این بنر برای همیشه حذف شود؟"
              className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold text-muted transition hover:border-danger hover:text-danger"
            >
              حذف بنر
            </ConfirmSubmit>
          )}
          <button
            type="submit"
            className="rounded-xl bg-brand px-5 py-2.5 text-xs font-extrabold text-brand-ink transition hover:opacity-90"
          >
            {banner ? 'ذخیره بنر' : 'افزودن بنر'}
          </button>
        </div>
      </div>
    </form>
  )
}
