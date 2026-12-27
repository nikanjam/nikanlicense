import { cookies } from 'next/headers'
import type { CartLine } from '@/lib/queries'

const CART_COOKIE = 'nikan_cart'
const MAX_LINES = 20
const MAX_QTY = 10

export async function readCart(): Promise<CartLine[]> {
  const raw = (await cookies()).get(CART_COOKIE)?.value
  if (!raw) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (item): item is CartLine =>
          typeof item === 'object' &&
          item !== null &&
          Number.isInteger((item as CartLine).planId) &&
          Number.isInteger((item as CartLine).qty),
      )
      .map((item) => ({
        planId: item.planId,
        qty: Math.min(Math.max(item.qty, 1), MAX_QTY),
      }))
      .slice(0, MAX_LINES)
  } catch {
    return []
  }
}

export async function writeCart(lines: CartLine[]) {
  const store = await cookies()
  if (lines.length === 0) {
    store.delete(CART_COOKIE)
    return
  }
  store.set(CART_COOKIE, JSON.stringify(lines.slice(0, MAX_LINES)), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
}

export function mergeLine(lines: CartLine[], planId: number, qty: number): CartLine[] {
  const existing = lines.find((line) => line.planId === planId)
  if (existing) {
    return lines.map((line) =>
      line.planId === planId ? { ...line, qty: Math.min(line.qty + qty, MAX_QTY) } : line,
    )
  }
  if (lines.length >= MAX_LINES) return lines
  return [...lines, { planId, qty: Math.min(Math.max(qty, 1), MAX_QTY) }]
}
