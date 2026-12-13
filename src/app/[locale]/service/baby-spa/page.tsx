import type { Metadata } from 'next'

import { SubPageTemplate } from '@/components/SubPageTemplate'
import { BabySpaPageContent } from '@/components/service/BabySpaPageContent'
import { buildSubPageMetadata, normalizeLocale, type LocalePageProps } from '@/lib/seo'

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params

  return buildSubPageMetadata(normalizeLocale(locale), '/service/baby-spa')
}

export default async function BabySpaPage({
  params,
}: LocalePageProps): Promise<React.JSX.Element> {
  const { locale } = await params
  const normalizedLocale = normalizeLocale(locale)

  return (
    <SubPageTemplate
      path="/service/baby-spa"
      localeOverride={normalizedLocale}
      heroImageSrc="/img/retreat/spa/after-bath.webp"
      heroImageAlt={normalizedLocale === 'ko' ? '목욕 후 타월에 싸여 엄마 품에서 잠든 아기' : 'A sleeping baby wrapped in a towel after bath time'}
    >
      <BabySpaPageContent />
    </SubPageTemplate>
  )
}
