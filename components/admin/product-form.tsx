import Image from 'next/image'
import { saveProduct } from '@/app/actions/admin'
import type { AdminProduct } from '@/lib/queries'

const inputClass =
  'w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none transition focus:border-accent'
const labelClass = 'text-xs font-semibold text-muted'

export function ProductForm({ product }: { product?: AdminProduct }) {
  return (
    <form
      action={saveProduct}
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6"
    >
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className={labelClass}>
            نام محصول
          </label>
          <input id="name" name="name" required maxLength={120} defaultValue={product?.name} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="slug" className={labelClass}>
            اسلاگ (آدرس صفحه)
          </label>
          <input
            id="slug"
            name="slug"
            required
            maxLength={80}
            dir="ltr"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            defaultValue={product?.slug}
            placeholder="chatgpt-plus"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="brand" className={labelClass}>
            برند (لاتین)
          </label>
          <input id="brand" name="brand" maxLength={80} defaultValue={product?.brand} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="category" className={labelClass}>
            دسته‌بندی
          </label>
          <input
            id="category"
            name="category"
            maxLength={80}
            defaultValue={product?.category}
            list="category-options"
            className={inputClass}
          />
          <datalist id="category-options">
            <option value="هوش مصنوعی" />
            <option value="طراحی و ویدیو" />
            <option value="ابزار حرفه‌ای" />
            <option value="سرگرمی و موسیقی" />
            <option value="آموزش" />
            <option value="اکانت و فضای ابری" />
          </datalist>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="tagline" className={labelClass}>
            معرفی کوتاه (روی کارت محصول)
          </label>
          <input id="tagline" name="tagline" maxLength={240} defaultValue={product?.tagline} className={inputClass} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="description" className={labelClass}>
            توضیحات کامل
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            maxLength={2000}
            defaultValue={product?.description}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="image" className={labelClass}>
            آدرس تصویر محصول
          </label>
          <div className="flex items-start gap-3">
            <input
              id="image"
              name="image"
              required
              maxLength={300}
              dir="ltr"
              placeholder="/products/chatgpt-plus.webp"
              defaultValue={product?.image}
              className={inputClass}
            />
            {product?.image && (
              <span className="relative block size-16 shrink-0 overflow-hidden rounded-xl border border-line bg-hero-shade">
                <Image src={product.image} alt="" fill sizes="64px" className="object-contain p-2" />
              </span>
            )}
          </div>
          <span className="text-xs text-muted">
            تصاویر موجود در پوشه public/products هستند؛ مثلاً /products/canva-pro.webp
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="badge" className={labelClass}>
            برچسب گوشه تصویر (اختیاری)
          </label>
          <input
            id="badge"
            name="badge"
            maxLength={40}
            placeholder="پرفروش"
            defaultValue={product?.badge ?? ''}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="sortOrder" className={labelClass}>
            ترتیب نمایش (عدد کوچکتر، بالاتر)
          </label>
          <input
            id="sortOrder"
            name="sortOrder"
            inputMode="numeric"
            dir="ltr"
            defaultValue={product?.sort_order ?? 0}
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="active" defaultChecked={product?.active ?? true} className="size-4 accent-[var(--accent)]" />
            فعال (نمایش در فروشگاه)
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} className="size-4 accent-[var(--accent)]" />
            منتخب
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-xl bg-accent px-6 py-3 text-sm font-extrabold text-accent-ink transition hover:bg-accent/90"
        >
          ذخیره محصول
        </button>
      </div>
    </form>
  )
}
