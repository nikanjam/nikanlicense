import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import type { StoreProduct } from '@/lib/queries'

export function ProductCard({ product }: { product: StoreProduct }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-0.5 hover:border-gold/70"
    >
      <div className="relative aspect-square overflow-hidden bg-surface-2">
        <Image
          src={product.image}
          alt={`تصویر ${product.name}`}
          fill
          sizes="(min-width: 1280px) 270px, (min-width: 768px) 30vw, 45vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-surface to-transparent"
        />
        {product.badge && (
          <span className="absolute start-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-gold-ink">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-xs font-medium tracking-wide text-muted">{product.brand}</span>
        <h3 className="text-base font-bold leading-6">{product.name}</h3>
        <p className="line-clamp-2 text-[13px] leading-6 text-muted">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted">
              {product.planCount > 1 ? `${formatNumber(product.planCount)} پلن` : 'یک پلن'}
            </span>
            <span className="num text-base font-extrabold">
              {product.planCount > 1 && <span className="text-xs font-medium text-muted">از </span>}
              {formatNumber(product.minPrice)}{' '}
              <span className="text-xs font-medium text-muted">تومان</span>
            </span>
          </div>
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
          >
            <ArrowLeft size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
