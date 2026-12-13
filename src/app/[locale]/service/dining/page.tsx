import { buildSubPageMetadata, normalizeLocale, type LocalePageProps } from '@/lib/seo'
import { DiningGallery } from '@/components/service/DiningGallery'

export async function generateMetadata({params}: LocalePageProps) {
  return buildSubPageMetadata(normalizeLocale((await params).locale), '/service/dining')
}

export default async function DiningPage({params}: LocalePageProps) {
  return <DiningGallery locale={normalizeLocale((await params).locale)} />
}
