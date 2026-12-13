'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  offset?: [string, string]
}

export function ScrollReveal({ children, className }: ScrollRevealProps): React.JSX.Element {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { y: 12, opacity: 0.92 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
