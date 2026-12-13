'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Start with a complete, still page during server rendering and hydration.
type MotionMode = 'still' | 'fade' | 'full'
const SiteMotion = createContext<MotionMode>('still')

export function SiteMotionProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<MotionMode>('still')

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 960px), (hover: none) and (pointer: coarse)')
    const update = () => setMode(reduce.matches ? 'still' : compact.matches ? 'fade' : 'full')
    update()
    reduce.addEventListener('change', update)
    compact.addEventListener('change', update)
    return () => {
      reduce.removeEventListener('change', update)
      compact.removeEventListener('change', update)
    }
  }, [])

  return <SiteMotion.Provider value={mode}>{children}</SiteMotion.Provider>
}

export function useSiteMotion() {
  const mode = useContext(SiteMotion)
  return {
    reduced: mode !== 'full',
    duration: (seconds: number) => mode === 'still' ? 0 : mode === 'fade' ? Math.min(.25, seconds) : seconds,
  }
}
