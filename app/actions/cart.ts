'use server'

import { revalidatePath } from 'next/cache'
import { mergeLine, readCart, writeCart } from '@/lib/cart'
import { query } from '@/lib/db'

const MAX_QTY = 10

function normalizeQty(qty: number) {
  if (!Number.isFinite(qty)) return 1
  return Math.min(Math.max(Math.trunc(qty), 1), MAX_QTY)
}

export async function addToCart(planId: number, qty = 1) {
  if (!Number.isInteger(planId) || planId <= 0) return
  const rows = await query<{ id: number }>(
    `select pl.id from plans pl join products p on p.id = pl.product_id
     where pl.id = $1 and pl.active and p.active`,
    [planId],
  )
  if (rows.length === 0) return

  const cart = await readCart()
  await writeCart(mergeLine(cart, planId, normalizeQty(qty)))
  revalidatePath('/', 'layout')
}

export async function updateCartQty(planId: number, qty: number) {
  if (!Number.isInteger(planId)) return
  const cart = await readCart()
  if (qty <= 0) {
    await writeCart(cart.filter((line) => line.planId !== planId))
  } else {
    await writeCart(
      cart.map((line) => (line.planId === planId ? { ...line, qty: normalizeQty(qty) } : line)),
    )
  }
  revalidatePath('/', 'layout')
}

export async function removeFromCart(planId: number) {
  if (!Number.isInteger(planId)) return
  const cart = await readCart()
  await writeCart(cart.filter((line) => line.planId !== planId))
  revalidatePath('/', 'layout')
}
