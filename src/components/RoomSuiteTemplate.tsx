import type { SuiteId } from '@/lib/cms/facilities'
import { roomFacilities } from '@/lib/cms/store'
import type { Locale } from './header/types'
import { RoomSuiteShowcase } from './pages/room-suites/RoomSuiteShowcase'
import { SubPageTemplate } from './SubPageTemplate'

export async function RoomSuiteTemplate({ suiteId, locale }: { suiteId: SuiteId, locale: Locale }) {
  const featureGroups = await roomFacilities(locale, suiteId)
  return (
    <SubPageTemplate path={`/room-suites/${suiteId}`} localeOverride={locale}>
      <RoomSuiteShowcase suiteId={suiteId} locale={locale} featureGroups={featureGroups} />
    </SubPageTemplate>
  )
}
