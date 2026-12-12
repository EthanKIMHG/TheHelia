import { useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { RefObject } from 'react'

// Each chapter opens as it enters the viewport. Use the same curve in reverse on the way back.
export function useLandingReveals(target: RefObject<HTMLElement | null>, inset: number, radius: number) {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'start start'] })
  const clipPath = useTransform(scrollYProgress, [0, .88], [
    `inset(0 ${inset}% round ${radius}vw ${radius}vw 0vw 0vw)`,
    'inset(0 0% round 0vw 0vw 0vw 0vw)',
  ])
  return { reduced, progress: scrollYProgress, clipPath: reduced ? undefined : clipPath }
}
