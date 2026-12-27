'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { query } from '@/lib/db'
import { fieldBool, fieldNumber, fieldText } from '@/lib/parse'
import { requireAdmin } from '@/lib/session'

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ORDER_STATUSES = ['new', 'paid', 'done', 'canceled'] as const

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`)
}

export async function saveProduct(formData: FormData) {
  await requireAdmin()

  const id = fieldNumber(formData, 'id')
  const backPath = id ? `/admin/products/${id}` : '/admin/products/new'

  const name = fieldText(formData, 'name', 120)
  const slug = fieldText(formData, 'slug', 80).toLowerCase()
  const brand = fieldText(formData, 'brand', 80)
  const category = fieldText(formData, 'category', 80)
  const tagline = fieldText(formData, 'tagline', 240)
  const description = fieldText(formData, 'description', 2000)
  const image = fieldText(formData, 'image', 300)
  const badge = fieldText(formData, 'badge', 40)
  const featured = fieldBool(formData, 'featured')
  const active = fieldBool(formData, 'active')
  const sortOrder = fieldNumber(formData, 'sortOrder') ?? 0

  if (!name) fail(backPath, 'نام محصول را وارد کنید.')
  if (!SLUG_PATTERN.test(slug)) fail(backPath, 'اسلاگ فقط با حروف کوچک انگلیسی، عدد و خط تیره مجاز است.')
  if (!image) fail(backPath, 'آدرس تصویر محصول را وارد کنید.')

  try {
    if (id) {
      await query(
        `update products set slug = $2, name = $3, brand = $4, category = $5, tagline = $6,
           description = $7, image = $8, badge = $9, featured = $10, active = $11, sort_order = $12,
           updated_at = now()
         where id = $1`,
        [id, slug, name, brand, category, tagline, description, image, badge || null, featured, active, sortOrder],
      )
      revalidatePath('/', 'layout')
      redirect(`/admin/products/${id}?saved=1`)
    }

    const created = await query<{ id: number }>(
      `insert into products (slug, name, brand, category, tagline, description, image, badge, featured, active, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`,
      [slug, name, brand, category, tagline, description, image, badge || null, featured, active, sortOrder],
    )
    revalidatePath('/', 'layout')
    redirect(`/admin/products/${created[0].id}?saved=1`)
  } catch (error) {
    if ((error as { code?: string }).code === '23505') {
      fail(backPath, 'این اسلاگ قبلاً استفاده شده است.')
    }
    throw error
  }
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin()
  const id = fieldNumber(formData, 'id')
  if (!id) fail('/admin', 'محصول پیدا نشد.')

  await query('delete from plans where product_id = $1', [id])
  await query('delete from products where id = $1', [id])
  revalidatePath('/', 'layout')
  redirect('/admin?saved=deleted')
}

export async function savePlan(formData: FormData) {
  await requireAdmin()
  const productId = fieldNumber(formData, 'productId')
  const id = fieldNumber(formData, 'id')
  const backPath = productId ? `/admin/products/${productId}` : '/admin'

  const label = fieldText(formData, 'label', 240)
  const price = fieldNumber(formData, 'price')
  const oldPrice = fieldNumber(formData, 'oldPrice')
  const note = fieldText(formData, 'note', 240)
  const active = fieldBool(formData, 'active')
  const sortOrder = fieldNumber(formData, 'sortOrder') ?? 0

  if (!productId) fail('/admin', 'محصول پیدا نشد.')
  if (!label) fail(backPath, 'عنوان پلن را وارد کنید.')
  if (price === null) fail(backPath, 'قیمت پلن را به تومان و بدون علامت وارد کنید.')

  if (id) {
    await query(
      `update plans set label = $2, price = $3, old_price = $4, note = $5, active = $6, sort_order = $7
       where id = $1 and product_id = $8`,
      [id, label, price, oldPrice, note, active, sortOrder, productId],
    )
  } else {
    await query(
      `insert into plans (product_id, label, price, old_price, note, active, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7)`,
      [productId, label, price, oldPrice, note, active, sortOrder],
    )
  }

  revalidatePath('/', 'layout')
  redirect(`${backPath}?saved=plan`)
}

export async function deletePlan(formData: FormData) {
  await requireAdmin()
  const id = fieldNumber(formData, 'id')
  const productId = fieldNumber(formData, 'productId')
  if (!id || !productId) fail('/admin', 'پلن پیدا نشد.')

  await query('delete from plans where id = $1 and product_id = $2', [id, productId])
  revalidatePath('/', 'layout')
  redirect(`/admin/products/${productId}?saved=plan-deleted`)
}

export async function saveBanner(formData: FormData) {
  await requireAdmin()
  const id = fieldNumber(formData, 'id')
  const eyebrow = fieldText(formData, 'eyebrow', 80)
  const title = fieldText(formData, 'title', 160)
  const subtitle = fieldText(formData, 'subtitle', 300)
  const image = fieldText(formData, 'image', 300)
  const href = fieldText(formData, 'href', 200) || '/'
  const cta = fieldText(formData, 'cta', 60) || 'مشاهده'
  const active = fieldBool(formData, 'active')
  const sortOrder = fieldNumber(formData, 'sortOrder') ?? 0

  if (!title) fail('/admin/banners', 'عنوان بنر را وارد کنید.')
  if (!image) fail('/admin/banners', 'آدرس تصویر بنر را وارد کنید.')

  if (id) {
    await query(
      `update banners set eyebrow = $2, title = $3, subtitle = $4, image = $5, href = $6, cta = $7,
         active = $8, sort_order = $9
       where id = $1`,
      [id, eyebrow, title, subtitle, image, href, cta, active, sortOrder],
    )
  } else {
    await query(
      `insert into banners (eyebrow, title, subtitle, image, href, cta, active, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [eyebrow, title, subtitle, image, href, cta, active, sortOrder],
    )
  }

  revalidatePath('/', 'layout')
  redirect('/admin/banners?saved=1')
}

export async function deleteBanner(formData: FormData) {
  await requireAdmin()
  const id = fieldNumber(formData, 'id')
  if (!id) fail('/admin/banners', 'بنر پیدا نشد.')

  await query('delete from banners where id = $1', [id])
  revalidatePath('/', 'layout')
  redirect('/admin/banners?saved=deleted')
}

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin()
  const id = fieldNumber(formData, 'id')
  const status = fieldText(formData, 'status', 20)
  if (!id || !ORDER_STATUSES.includes(status as (typeof ORDER_STATUSES)[number])) {
    fail('/admin/orders', 'وضعیت سفارش معتبر نیست.')
  }

  await query('update orders set status = $2 where id = $1', [id, status])
  redirect('/admin/orders?saved=1')
}
