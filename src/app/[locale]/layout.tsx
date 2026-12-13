import { siteContent } from '@/lib/cms/store'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LocaleShell } from '@/components/LocaleShell'
import type { Locale } from '@/components/header/types'
import { SITE_URL } from '@/lib/site'

const SUPPORTED_LOCALES: Locale[] = ['ko', 'en']

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map(locale => ({ locale }))
}

type LocaleLayoutProps = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params

  const isKo = locale === 'ko'
  const title = isKo
    ? '더 헬리아 산후조리원 | 프리미엄 산후조리원'
    : 'The Helia | Premium Postpartum Care Center'
  const description = isKo
    ? '더 헬리아 산후조리원은 산모의 휴식과 회복, 신생아 돌봄을 위한 공간입니다.'
    : 'The Helia offers postpartum recovery and newborn care in a quiet setting.'

  return {
    title: {
      template: `%s | ${isKo ? '더 헬리아 산후조리원' : 'The Helia'}`,
      default: title,
    },
    description,
    keywords: isKo
      ? ['산후조리원', '프리미엄 산후조리원', '더 헬리아 산후조리원', '더헬리아', '산모 케어', '신생아 케어']
      : ['Postpartum Care Center', 'Korea Postpartum Care', 'The Helia', 'Newborn Care'],
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: isKo ? '더 헬리아 산후조리원' : 'The Helia Postpartum Care Center',
      locale: locale,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'ko': '/ko',
        'en': '/en',
      },
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps): Promise<React.JSX.Element> {
  const { locale: localeParam } = await params
  if (!SUPPORTED_LOCALES.includes(localeParam as Locale)) {
    notFound()
  }

  const locale = localeParam as Locale
  return <LocaleShell locale={locale} content={await siteContent(locale)}>{children}</LocaleShell>
}
