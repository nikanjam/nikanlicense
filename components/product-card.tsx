import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import type { StoreProduct } from '@/lib/queries'

type ProductCardProps = {
  product: StoreProduct
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.slug}`}
      style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
      className="product-card card-enter group relative flex flex-col rounded-[1.55rem] border border-line bg-surface outline-none hover:z-20 hover:border-brand/60 focus-visible:z-20 focus-visible:border-brand"
    >
      <div className="relative rounded-t-[1.55rem] px-4 pb-6 pt-5">
        <div
          aria-hidden
          className="stage-grid absolute inset-0 overflow-hidden rounded-t-[1.55rem] bg-hero-shade"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(61,92,255,0.3),transparent_65%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-hero-ink/15 to-transparent" />
        </div>

        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-[1.7rem] border border-dashed border-hero-ink/20 transition-colors duration-300 group-hover:border-accent/70"
        />

        <div className="relative z-10 mx-auto aspect-square w-[64%]">
          <div className="product-tile size-full overflow-hidden rounded-[1.35rem]">
            <Image
              src={product.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 200px, (min-width: 768px) 28vw, 36vw"
              className="object-cover"
            />
          </div>
        </div>

        {product.badge && (
          <span className="absolute end-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-ink shadow-lg shadow-hero-shade/30">
            <Sparkles size={12} aria-hidden />
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 border-t border-line/70 p-4">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-muted">
          <span className="rounded-md bg-surface-2 px-1.5 py-0.5 transition-colors group-hover:bg-accent/10 group-hover:text-accent">
            {product.category}
          </span>
          <span className="truncate">{product.brand}</span>
        </div>

        <h3 className="text-balance text-base font-extrabold leading-6">{product.name}</h3>
        <p className="line-clamp-2 text-[13px] leading-6 text-muted">{product.tagline}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-muted">
              {product.planCount > 1
                ? `${formatNumber(product.planCount)} پلن، شروع از`
                : 'قیمت'}
            </span>
            <span className="num text-lg font-black leading-none">
              {formatNumber(product.minPrice)}
              <span className="ms-1 text-[11px] font-medium text-muted">تومان</span>
            </span>
          </div>
          <span
            aria-hidden
            className="product-arrow grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface-2 text-foreground"
          >
            <ArrowLeft size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
