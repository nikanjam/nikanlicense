import type { MetadataRoute } from 'next'
import { getStoreProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

function siteOrigin() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return 'http://localhost:3000'
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = siteOrigin()
  const products = await getStoreProducts()

  return [
    { url: origin, changeFrequency: 'daily', priority: 1 },
    ...products.map((product) => ({
      url: `${origin}/product/${product.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
