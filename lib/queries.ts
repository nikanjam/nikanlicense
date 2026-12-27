import { query } from '@/lib/db'

export type Banner = {
  id: number
  eyebrow: string
  title: string
  subtitle: string
  image: string
  href: string
  cta: string
  active: boolean
  sortOrder: number
}

export type StoreProduct = {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  tagline: string
  image: string
  badge: string | null
  featured: boolean
  planCount: number
  minPrice: number
  maxPrice: number
}

export type Plan = {
  id: number
  productId: number
  label: string
  price: number
  oldPrice: number | null
  note: string
  active: boolean
  sortOrder: number
}

export type ProductDetail = {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  tagline: string
  description: string
  image: string
  badge: string | null
  active: boolean
  plans: Plan[]
}

export type CartLine = { planId: number; qty: number }

export type CartLineDetail = {
  planId: number
  productId: number
  productName: string
  productSlug: string
  productImage: string
  planLabel: string
  price: number
  qty: number
  available: boolean
}

type ProductDb = {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  tagline: string
  description: string
  image: string
  badge: string | null
  featured: boolean
  active: boolean
  sort_order: number
}

type PlanDb = {
  id: number
  product_id: number
  label: string
  price: number
  old_price: number | null
  note: string
  active: boolean
  sort_order: number
}

export type AdminProduct = ProductDb
export type AdminPlan = PlanDb

function mapPlan(row: PlanDb): Plan {
  return {
    id: row.id,
    productId: row.product_id,
    label: row.label,
    price: row.price,
    oldPrice: row.old_price,
    note: row.note,
    active: row.active,
    sortOrder: row.sort_order,
  }
}

export async function getActiveBanners(): Promise<Banner[]> {
  const rows = await query<Banner>(
    `select id, eyebrow, title, subtitle, image, href, cta, active, sort_order as "sortOrder"
     from banners where active order by sort_order, id`,
  )
  return rows
}

export async function getStoreProducts(): Promise<StoreProduct[]> {
  const rows = await query<{
    id: number
    slug: string
    name: string
    brand: string
    category: string
    tagline: string
    image: string
    badge: string | null
    featured: boolean
    plan_count: number
    min_price: number
    max_price: number
  }>(
    `select p.id, p.slug, p.name, p.brand, p.category, p.tagline, p.image, p.badge, p.featured,
            count(pl.id)::int as plan_count, min(pl.price)::int as min_price, max(pl.price)::int as max_price
     from products p
     join plans pl on pl.product_id = p.id and pl.active
     where p.active
     group by p.id
     order by p.sort_order, p.id`,
  )
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.category,
    tagline: row.tagline,
    image: row.image,
    badge: row.badge,
    featured: row.featured,
    planCount: row.plan_count,
    minPrice: row.min_price,
    maxPrice: row.max_price,
  }))
}

export type StoreCategory = {
  name: string
  count: number
}

export async function getStoreCategories(): Promise<StoreCategory[]> {
  const rows = await query<{ category: string; count: number }>(
    `select p.category, count(*)::int as count
     from products p
     where p.active
       and exists (select 1 from plans pl where pl.product_id = p.id and pl.active)
     group by p.category
     order by count desc, p.category`,
  )
  return rows.map((row) => ({ name: row.category, count: row.count }))
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const products = await query<ProductDb>(
    `select id, slug, name, brand, category, tagline, description, image, badge, featured, active, sort_order
     from products where slug = $1 limit 1`,
    [slug],
  )
  const product = products[0]
  if (!product) return null

  const plans = await query<PlanDb>(
    `select id, product_id, label, price, old_price, note, active, sort_order
     from plans where product_id = $1 and active order by sort_order, id`,
    [product.id],
  )

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    category: product.category,
    tagline: product.tagline,
    description: product.description,
    image: product.image,
    badge: product.badge,
    active: product.active,
    plans: plans.map(mapPlan),
  }
}

export async function getCartDetails(lines: CartLine[]): Promise<CartLineDetail[]> {
  if (lines.length === 0) return []
  const ids = lines.map((line) => line.planId)
  const rows = await query<{
    plan_id: number
    product_id: number
    product_name: string
    product_slug: string
    product_image: string
    plan_label: string
    price: number
    plan_active: boolean
    product_active: boolean
  }>(
    `select pl.id as plan_id, pl.product_id, pl.label as plan_label, pl.price, pl.active as plan_active,
            p.name as product_name, p.slug as product_slug, p.image as product_image, p.active as product_active
     from plans pl join products p on p.id = pl.product_id
     where pl.id = any($1::int[])`,
    [ids],
  )

  return lines
    .map((line) => {
      const row = rows.find((item) => item.plan_id === line.planId)
      if (!row) return null
      return {
        planId: row.plan_id,
        productId: row.product_id,
        productName: row.product_name,
        productSlug: row.product_slug,
        productImage: row.product_image,
        planLabel: row.plan_label,
        price: row.price,
        qty: line.qty,
        available: row.plan_active && row.product_active,
      }
    })
    .filter((item): item is CartLineDetail => item !== null)
}

export async function getAdminProducts() {
  const rows = await query<{
    id: number
    slug: string
    name: string
    brand: string
    category: string
    image: string
    badge: string | null
    featured: boolean
    active: boolean
    sort_order: number
    plan_count: number
    min_price: number | null
  }>(
    `select p.id, p.slug, p.name, p.brand, p.category, p.image, p.badge, p.featured, p.active, p.sort_order,
            count(pl.id) filter (where pl.active)::int as plan_count,
            min(pl.price) filter (where pl.active)::int as min_price
     from products p
     left join plans pl on pl.product_id = p.id
     group by p.id
     order by p.sort_order, p.id`,
  )
  return rows
}

export async function getAdminProduct(id: number) {
  const products = await query<ProductDb>(
    `select id, slug, name, brand, category, tagline, description, image, badge, featured, active, sort_order
     from products where id = $1 limit 1`,
    [id],
  )
  const product = products[0]
  if (!product) return null
  const plans = await query<PlanDb>(
    `select id, product_id, label, price, old_price, note, active, sort_order
     from plans where product_id = $1 order by sort_order, id`,
    [id],
  )
  return { product, plans }
}

export async function getAdminBanners(): Promise<Banner[]> {
  return query<Banner>(
    `select id, eyebrow, title, subtitle, image, href, cta, active, sort_order as "sortOrder"
     from banners order by sort_order, id`,
  )
}

export async function getAdminOrders() {
  const orders = await query<{
    id: number
    code: string
    customer_name: string
    contact: string
    note: string
    total: number
    status: string
    created_at: Date
  }>(`select id, code, customer_name, contact, note, total, status, created_at from orders order by id desc limit 100`)

  if (orders.length === 0) return []

  const items = await query<{
    order_id: number
    product_name: string
    plan_label: string
    price: number
    quantity: number
  }>(
    `select order_id, product_name, plan_label, price, quantity from order_items where order_id = any($1::int[]) order by id`,
    [orders.map((order) => order.id)],
  )

  return orders.map((order) => ({
    ...order,
    items: items.filter((item) => item.order_id === order.id),
  }))
}

export async function countUsers(): Promise<number> {
  const rows = await query<{ count: number }>('select count(*)::int as count from "user"')
  return rows[0]?.count ?? 0
}
