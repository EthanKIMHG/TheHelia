import type { Metadata } from 'next'

import { guideContent } from '@/lib/cms/store'
import GuideNavigation from './GuideNavigation'
import { GuideHome, GuideSheet } from './GuideView'
import s from './Guide.module.css'

export const metadata: Metadata = {
  title: '이용·시설 안내 | 더헬리아 산후조리원',
  robots: { index: false, follow: false },
}

export default async function GuidePage(): Promise<React.JSX.Element> {
  const guide = await guideContent()
  return (
    <main className={s.guide} id="guide" tabIndex={-1}>
      <GuideNavigation />
      <GuideHome guide={guide} />
      {['schedule', 'phone', ...guide.topics.map(topic => topic.id)].map(id => (
        <GuideSheet key={id} guide={guide} id={id} />
      ))}
    </main>
  )
}
