'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Banner } from '@/lib/queries'

const ROTATION_MS = 7000

export function HeroCarousel({ banners }: { banners: Banner[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = banners.length

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return
      setActive(((index % total) + total) % total)
    },
    [total],
  )

  useEffect(() => {
    if (paused || total < 2) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total)
    }, ROTATION_MS)
    return () => window.clearInterval(timer)
  }, [paused, total])

  if (total === 0) return null

  return (
    <section
      aria-roledescription="اسلایدر"
      aria-label="پیشنهادهای نیکان لایسنس"
      className="relative h-[500px] overflow-hidden rounded-3xl border border-line bg-hero-shade sm:h-[440px] lg:h-[500px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {banners.map((banner, index) => {
        const isActive = index === active
        return (
          <article
            key={banner.id}
            aria-hidden={!isActive}
            aria-roledescription="اسلاید"
            aria-label={`${index + 1} از ${total}`}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Image
              src={banner.image}
              alt=""
              fill
              priority={index === 0}
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover object-[22%_50%] sm:object-center"
            />
            <div
              className="absolute inset-0 sm:hidden"
              style={{
                background:
                  'linear-gradient(to top, rgba(6,17,15,0.97) 30%, rgba(6,17,15,0.72) 62%, rgba(6,17,15,0.35) 100%)',
              }}
            />
            <div
              className="absolute inset-0 hidden sm:block"
              style={{
                background:
                  'linear-gradient(to right, rgba(6,17,15,0) 28%, rgba(6,17,15,0.82) 62%, rgba(6,17,15,0.96) 100%)',
              }}
            />

            <div className="relative z-20 flex h-full flex-col justify-end gap-4 p-6 sm:max-w-[62%] sm:justify-center sm:p-10 lg:p-12">
              {banner.eyebrow && (
                <span className="w-fit rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                  {banner.eyebrow}
                </span>
              )}
              <h2 className="text-balance text-2xl font-extrabold leading-[1.35] text-hero-ink sm:text-3xl lg:text-[2.5rem]">
                {banner.title}
              </h2>
              {banner.subtitle && (
                <p className="max-w-md text-sm leading-relaxed text-hero-ink/80 sm:text-base">
                  {banner.subtitle}
                </p>
              )}
              <Link
                href={banner.href}
                tabIndex={isActive ? 0 : -1}
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-gold-ink transition hover:bg-gold/90"
              >
                {banner.cta}
                <ArrowLeft size={18} />
              </Link>
            </div>
          </article>
        )
      })}

      {total > 1 && (
        <div className="absolute bottom-5 left-5 z-30 flex items-center gap-2 sm:left-10 lg:left-12">
          {banners.map((banner, index) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`نمایش اسلاید ${index + 1}`}
              aria-current={index === active}
              className={`h-2 rounded-full transition-all ${
                index === active ? 'w-7 bg-gold' : 'w-2 bg-hero-ink/40 hover:bg-hero-ink/70'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
