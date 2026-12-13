import { scroll, useMotionValue, useTransform, type UseScrollOptions } from 'framer-motion'
import { useLayoutEffect, type RefObject } from 'react'
import { useSiteMotion } from '@/components/common/SiteMotion'

type Target = RefObject<HTMLElement | null>
type Offset = NonNullable<UseScrollOptions['offset']>[number]

// Don't attach any scroll measurements to static mobile sections.
export function useSceneProgress(target: Target, start: Offset, end: Offset) {
  const { reduced } = useSiteMotion()
  const progress = useMotionValue(0)
  useLayoutEffect(() => {
    if (reduced || !target.current) return
    // Use the two-argument form to track offsets relative to this element.
    return scroll((_, info) => progress.set(info.y.progress), { target: target.current, offset: [start, end] })
  }, [target, start, end, reduced, progress])
  return progress
}

export function useLandingReveals(target: Target, inset: number, radius: number) {
  const motion = useSiteMotion()
  const progress = useSceneProgress(target, 'start end', 'start start')
  const clipPath = useTransform(progress, [0, .88], [
    `inset(0 ${inset}% round ${radius}vw ${radius}vw 0vw 0vw)`,
    'inset(0 0% round 0vw 0vw 0vw 0vw)',
  ])
  return { ...motion, progress, clipPath: motion.reduced ? undefined : clipPath }
}
