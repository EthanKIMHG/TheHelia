'use client'

import { createContext, useContext } from 'react'
import type { PublicContent } from '@/lib/cms/content'

export const SiteContent = createContext<PublicContent | null>(null)
export function useContent() {
  const value = useContext(SiteContent)
  if (!value) throw new Error('Missing site content')
  return value
}
