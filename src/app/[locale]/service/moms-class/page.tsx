import type { Metadata } from 'next'

import { SubPageTemplate } from '@/components/SubPageTemplate'
import { MomsClassPageContent } from '@/components/service/MomsClassPageContent'
import { buildSubPageMetadata, normalizeLocale, type LocalePageProps } from '@/lib/seo'

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params

  return buildSubPageMetadata(normalizeLocale(locale), '/service/moms-class')
}

export default async function MomsClassPage({
  params,
}: LocalePageProps): Promise<React.JSX.Element> {
  const { locale } = await params
  const normalizedLocale = normalizeLocale(locale)

  return (
    <SubPageTemplate
      path="/service/moms-class"
      localeOverride={normalizedLocale}
      heroImageSrc="/img/retreat/class.webp"
      heroImageAlt={normalizedLocale === 'ko' ? '함께 아기 속싸개를 접는 모습' : 'Learning to fold a swaddle together'}
    >
      <MomsClassPageContent locale={normalizedLocale} />
    </SubPageTemplate>
  )
}
