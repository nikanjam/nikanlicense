import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import type { StoreProduct } from '@/lib/queries'

export function ProductCard({ product }: { product: StoreProduct }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-hero-shade/15"
    >
      <div className="relative aspect-square overflow-hidden border-b border-line bg-hero-shade">
        <Image
          src={product.image}
          alt={`تصویر ${product.name}`}
          fill
          sizes="(min-width: 1280px) 270px, (min-width: 768px) 30vw, 45vw"
          className="object-cover transition duration-500 group-hover:scale-[1.05]"
        />
        {product.badge && (
          <span className="absolute start-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-ink shadow-lg shadow-hero-shade/25">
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
            className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-2 text-foreground transition group-hover:bg-brand group-hover:text-brand-ink"
          >
            <ArrowLeft size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
