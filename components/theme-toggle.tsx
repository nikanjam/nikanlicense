'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'nikan-theme'

function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(readTheme())

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystemTheme = () => {
      let stored: string | null = null
      try {
        stored = localStorage.getItem(STORAGE_KEY)
      } catch {
        stored = null
      }
      if (stored === 'light' || stored === 'dark') return
      const next: Theme = media.matches ? 'dark' : 'light'
      document.documentElement.dataset.theme = next
      setTheme(next)
    }

    media.addEventListener('change', followSystemTheme)
    return () => media.removeEventListener('change', followSystemTheme)
  }, [])

  const toggleTheme = () => {
    const next: Theme = (theme ?? readTheme()) === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Private-mode storage can throw; the theme still applies for this session.
    }
    setTheme(next)
  }

  const label =
    theme === null
      ? 'تغییر حالت روشن و تاریک'
      : theme === 'dark'
        ? 'تغییر به حالت روشن'
        : 'تغییر به حالت تاریک'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`grid shrink-0 place-items-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/60 hover:text-brand ${
        compact ? 'size-9' : 'size-11'
      }`}
    >
      <Sun size={compact ? 16 : 20} aria-hidden className="theme-icon-sun" />
      <Moon size={compact ? 16 : 20} aria-hidden className="theme-icon-moon" />
    </button>
  )
}
