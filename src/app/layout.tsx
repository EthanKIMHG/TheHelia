import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import localFont from 'next/font/local'

import PageTransition from '@/components/PageTransition'
import { SITE_URL } from '@/lib/site'

import './globals.css'

const display = localFont({
  src: '../../public/font/source-serif-pro.regular.otf',
  variable: '--font-display',
  display: 'swap',
})

const cormorant = localFont({
  src: [
    { path: '../../public/font/cormorant-garamond-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../public/font/cormorant-garamond-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  preload: false,
})

const korean = localFont({
  src: [
    { path: '../../public/font/MaruBuri-Regular.otf', weight: '400' },
    { path: '../../public/font/MaruBuri-SemiBold.otf', weight: '600' },
  ],
  variable: '--font-maru',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: '/favicon1.ico/manifest.json',
  icons: {
    icon: [
      { url: '/favicon1.ico/favicon.ico' },
      { url: '/favicon1.ico/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon1.ico/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon1.ico/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon1.ico/android-icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/favicon1.ico/favicon.ico'],
    apple: [
      { url: '/favicon1.ico/apple-icon.png' },
      { url: '/favicon1.ico/apple-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'msapplication-config': '/favicon1.ico/browserconfig.xml',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <html lang="ko" className={`${display.variable} ${korean.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <PageTransition>{children}</PageTransition>
        <Analytics />
        <SpeedInsights />
        {/* Liquid Glass refraction filter — warps the backdrop behind .glass surfaces
            for the "liquid" lens look (Chromium; Safari/Firefox fall back to blur). */}
        <svg
          aria-hidden
          width="0"
          height="0"
          style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
        >
          <filter
            id="liquidGlass"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.009 0.011"
              numOctaves={2}
              seed={7}
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="softNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="softNoise"
              scale={54}
              xChannelSelector="R"
              yChannelSelector="G"
              result="disp"
            />
            <feGaussianBlur in="disp" stdDeviation="1.2" />
          </filter>
        </svg>
      </body>
    </html>
  )
}
