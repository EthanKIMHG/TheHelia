import type { Metadata } from 'next'

import { NewbornPageContent } from '@/components/pages/service/infant-room/NewbornPageContent'
import { SubPageTemplate } from '@/components/SubPageTemplate'
import { buildSubPageMetadata, normalizeLocale, type LocalePageProps } from '@/lib/seo'

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params

  return buildSubPageMetadata(normalizeLocale(locale), '/service/infant-room')
}

export default async function InfantRoomPage({
  params,
}: LocalePageProps): Promise<React.JSX.Element> {
  const { locale } = await params
  const normalizedLocale = normalizeLocale(locale)

  return (
    <SubPageTemplate
      path="/service/infant-room"
      localeOverride={normalizedLocale}
      heroImageSrc="/img/retreat/infant/watch.webp"
      heroImageAlt={normalizedLocale === 'ko' ? '신생아실 통창 앞에서 아기를 바라보는 엄마' : 'A mother looking through the nursery window'}
    >
      <NewbornPageContent locale={normalizedLocale} />
    </SubPageTemplate>
  )
}
