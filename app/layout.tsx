import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Vazirmatn } from 'next/font/google'
import './globals.css'

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'نیکان لایسنس | خرید اشتراک و اکانت اورجینال',
  description:
    'خرید اشتراک و اکانت اورجینال سرویس‌های محبوب مثل چت‌جی‌پی‌تی، کانوا، اسپاتیفای، کلاد و نتفلیکس با تحویل آنی و ضمانت.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f2e8' },
    { media: '(prefers-color-scheme: dark)', color: '#0a1a18' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${jetbrains.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-brand-ink"
        >
          رفتن به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  )
}
