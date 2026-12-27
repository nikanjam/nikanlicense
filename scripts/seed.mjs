import fs from 'node:fs'
import { Client } from 'pg'

const catalog = JSON.parse(
  fs.readFileSync(new URL('./data/catalog.json', import.meta.url), 'utf8'),
)

const banners = [
  {
    eyebrow: 'پیشنهاد ویژه',
    title: 'کانوا پرو؛ طراحی، ویدیو و هوش مصنوعی',
    subtitle:
      'قالب‌های آماده، حذف پس‌زمینه و ساخت ویدیو با کانوا پرو؛ فعال‌سازی روی اکانت شخصی خودت از ۱۷۹ هزار تومان.',
    image: '/banners/hero-canva.webp',
    href: '/product/canva-pro',
    cta: 'خرید کانوا پرو',
  },
  {
    eyebrow: 'پرفروش‌ترین‌های این ماه',
    title: 'اشتراک‌های اورجینال، تحویل در چند دقیقه',
    subtitle:
      'از چت‌جی‌پی‌تی و کلاد تا کانوا و اسپاتیفای؛ پلن دلخواهت را انتخاب کن و همان لحظه فعالش کن.',
    image: '/banners/hero-ai.webp',
    href: '/#products',
    cta: 'دیدن محصولات',
  },
  {
    eyebrow: 'سرگرمی بدون وقفه',
    title: 'نتفلیکس، اسپاتیفای و یوتیوب پرمیوم',
    subtitle: 'اشتراک ماهانه با ضمانت و امکان تمدید؛ روی اکانت شخصی خودت.',
    image: '/banners/hero-media.webp',
    href: '/product/spotify-premium',
    cta: 'مشاهده اسپاتیفای',
  },
]

const client = new Client({ connectionString: process.env.DATABASE_URL })
await client.connect()

const bannerCount = await client.query('select count(*)::int as count from banners')
if (bannerCount.rows[0].count === 0) {
  for (const [index, banner] of banners.entries()) {
    await client.query(
      'insert into banners (eyebrow, title, subtitle, image, href, cta, sort_order) values ($1,$2,$3,$4,$5,$6,$7)',
      [banner.eyebrow, banner.title, banner.subtitle, banner.image, banner.href, banner.cta, index],
    )
  }
  console.log('[seed] banners inserted:', banners.length)
} else {
  console.log('[seed] banners already exist, skipping')
}

let insertedProducts = 0
let insertedPlans = 0
for (const product of catalog) {
  const existing = await client.query('select id from products where slug = $1', [product.slug])
  if (existing.rows.length > 0) continue

  const result = await client.query(
    `insert into products (slug, name, brand, category, tagline, description, image, badge, featured, active, sort_order)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,true,$10) returning id`,
    [
      product.slug,
      product.name,
      product.brand,
      product.category,
      product.tagline,
      product.description,
      product.image,
      product.badge,
      product.featured,
      product.sortOrder,
    ],
  )
  const productId = result.rows[0].id
  insertedProducts += 1

  for (const [index, plan] of product.plans.entries()) {
    await client.query(
      'insert into plans (product_id, label, price, old_price, note, active, sort_order) values ($1,$2,$3,$4,$5,true,$6)',
      [productId, plan.label, plan.price, plan.oldPrice ?? null, plan.note, plan.sortOrder ?? index],
    )
    insertedPlans += 1
  }
}

console.log(`[seed] products inserted: ${insertedProducts}, plans inserted: ${insertedPlans}`)
await client.end()
