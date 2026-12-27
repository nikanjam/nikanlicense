'use server'

import { randomInt } from 'node:crypto'
import { redirect } from 'next/navigation'
import { pool } from '@/lib/db'
import { readCart, writeCart } from '@/lib/cart'
import { getCartDetails } from '@/lib/queries'
import { fieldText } from '@/lib/parse'

export type CheckoutState = { error?: string }

function createOrderCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let suffix = ''
  for (let index = 0; index < 6; index += 1) suffix += alphabet[randomInt(alphabet.length)]
  return `NK-${suffix}`
}

export async function placeOrder(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const customerName = fieldText(formData, 'customerName', 80)
  const contact = fieldText(formData, 'contact', 120)
  const note = fieldText(formData, 'note', 500)

  if (customerName.length < 3) return { error: 'نام و نام خانوادگی را کامل وارد کنید.' }
  if (contact.length < 6) return { error: 'شماره تماس یا آیدی تلگرام را درست وارد کنید.' }

  const lines = await readCart()
  const details = (await getCartDetails(lines)).filter((item) => item.available)
  if (details.length === 0) return { error: 'سبد خرید شما خالی است.' }

  const total = details.reduce((sum, item) => sum + item.price * item.qty, 0)
  const code = createOrderCode()

  const client = await pool.connect()
  try {
    await client.query('begin')
    const order = await client.query<{ id: number }>(
      `insert into orders (code, customer_name, contact, note, total)
       values ($1, $2, $3, $4, $5) returning id`,
      [code, customerName, contact, note, total],
    )
    const orderId = order.rows[0].id
    for (const item of details) {
      await client.query(
        `insert into order_items (order_id, product_id, plan_id, product_name, plan_label, price, quantity)
         values ($1, $2, $3, $4, $5, $6, $7)`,
        [orderId, item.productId, item.planId, item.productName, item.planLabel, item.price, item.qty],
      )
    }
    await client.query('commit')
  } catch (error) {
    await client.query('rollback')
    throw error
  } finally {
    client.release()
  }

  await writeCart([])
  redirect(`/checkout/success?code=${code}`)
}
