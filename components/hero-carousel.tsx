'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Pause, Play } from 'lucide-react'
import type { Banner } from '@/lib/queries'

const ROTATION_MS = 7000

export function HeroCarousel({ banners }: { banners: Banner[] }) {
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [pausedByUser, setPausedByUser] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const total = banners.length
  const autoplay = !hovered && !pausedByUser && !reducedMotion

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return
      setActive(((index % total) + total) % total)
    },
    [total],
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!autoplay || total < 2) return
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total)
    }, ROTATION_MS)
    return () => window.clearInterval(timer)
  }, [autoplay, total])

  if (total === 0) return null

  return (
    <section
      aria-roledescription="اسلایدر"
      aria-label="پیشنهادهای نیکان لایسنس"
      className="relative h-[440px] overflow-hidden rounded-[1.75rem] border border-line bg-hero-shade sm:h-[460px] lg:h-[520px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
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
              className="object-cover object-[16%_50%] sm:object-[34%_50%] lg:object-center"
            />
            <div
              className="absolute inset-0 sm:hidden"
              style={{
                background:
                  'linear-gradient(to top, rgba(5,7,15,0.96) 34%, rgba(5,7,15,0.72) 64%, rgba(5,7,15,0.22) 100%)',
              }}
            />
            <div
              className="absolute inset-0 hidden sm:block"
              style={{
                background:
                  'linear-gradient(to right, rgba(5,7,15,0) 26%, rgba(5,7,15,0.72) 58%, rgba(5,7,15,0.96) 100%)',
              }}
            />

            <div className="relative z-20 flex h-full flex-col justify-end gap-3.5 p-5 pb-16 sm:max-w-[62%] sm:justify-center sm:gap-4 sm:p-12 sm:pb-10 lg:p-14">
              {banner.eyebrow && (
                <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-ink">
                  {banner.eyebrow}
                </span>
              )}
              <h2 className="text-balance text-2xl font-extrabold leading-[1.4] text-hero-ink sm:text-3xl lg:text-[2.55rem]">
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
                className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink transition hover:bg-accent/90"
              >
                {banner.cta}
                <ArrowLeft size={18} aria-hidden />
              </Link>
            </div>
          </article>
        )
      })}

      {total > 1 && (
        <div className="absolute bottom-4 left-4 z-30 flex items-center gap-1 rounded-full bg-hero-shade/55 p-1.5 backdrop-blur-sm sm:left-8">
          <button
            type="button"
            onClick={() => setPausedByUser((value) => !value)}
            aria-pressed={pausedByUser}
            aria-label={pausedByUser ? 'پخش خودکار اسلایدها' : 'توقف پخش خودکار اسلایدها'}
            className="grid size-8 place-items-center rounded-full text-hero-ink/80 transition hover:bg-hero-ink/10 hover:text-hero-ink"
          >
            {pausedByUser ? (
              <Play size={14} aria-hidden />
            ) : (
              <Pause size={14} aria-hidden />
            )}
          </button>

          {banners.map((banner, index) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`نمایش اسلاید ${index + 1}`}
              aria-current={index === active}
              className="grid h-8 w-6 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  index === active ? 'w-5 bg-accent' : 'w-1.5 bg-hero-ink/50 hover:bg-hero-ink/80'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
