import Link from 'next/link'

type BrandLogoProps = {
  tone?: 'default' | 'onDark'
  showTagline?: boolean
  href?: string
}

export function BrandLogo({ tone = 'default', showTagline = true, href = '/' }: BrandLogoProps) {
  const onDark = tone === 'onDark'

  return (
    <Link
      href={href}
      aria-label="نیکان لایسنس، صفحه اصلی"
      className="group flex shrink-0 items-center gap-3"
    >
      <span
        className={`relative grid size-11 shrink-0 place-items-center rounded-[0.95rem] border transition-colors duration-300 ${
          onDark
            ? 'border-hero-ink/15 bg-hero-ink/5 group-hover:border-accent/60'
            : 'border-line bg-surface group-hover:border-brand/50'
        }`}
      >
        <span
          aria-hidden
          className={`absolute inset-1.5 rounded-[0.65rem] border border-dashed transition-colors duration-300 ${
            onDark
              ? 'border-hero-ink/25 group-hover:border-accent/70'
              : 'border-brand/30 group-hover:border-accent/70'
          }`}
        />
        <span className="brand-tile relative grid size-8 place-items-center rounded-[0.65rem] bg-brand text-base font-black leading-none text-brand-ink shadow-md shadow-brand/35">
          ن
        </span>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            onDark ? 'text-hero-ink' : 'text-foreground'
          }`}
        >
          نیکان <span className="text-accent">لایسنس</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[11px] font-medium ${
              onDark ? 'text-hero-ink/60' : 'text-muted'
            }`}
          >
            اشتراک اورجینال، تحویل آنی
          </span>
        )}
      </span>
    </Link>
  )
}
