import { SubPageTemplate } from './SubPageTemplate'
import type { ReactNode } from 'react'
import type { Locale } from './header/types'

export function RoomSuiteTemplate({ path, children, localeOverride }: {
  path: string
  children: ReactNode
  localeOverride: Locale
}) {
  return <SubPageTemplate path={path} localeOverride={localeOverride}>{children}</SubPageTemplate>
}
