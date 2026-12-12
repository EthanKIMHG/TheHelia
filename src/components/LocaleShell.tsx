'use client'

import { Footer } from '@/components/Footer'
import Header from '@/components/Header'
import { ThemeLocaleProvider } from '@/context/theme-locale-context'
import clsx from 'clsx'

import type { Locale } from './header/types'

interface LocaleShellProps {
  locale: Locale
  children: React.ReactNode
}

export function LocaleShell({ locale, children }: LocaleShellProps) {
  const fontClass = locale === 'ko' ? 'font-locale-ko' : 'font-locale-en'

  return (
    <ThemeLocaleProvider initialLocale={locale}>
      <div lang={locale} className={clsx("min-h-dvh", fontClass)}>
        <Header />
        <main id="content" className="min-h-[calc(100dvh-4rem)] w-full transition-colors md:min-h-[calc(100dvh-5rem)]">
          {children}
        </main>
        <Footer />
      </div>
    </ThemeLocaleProvider>
  )
}
