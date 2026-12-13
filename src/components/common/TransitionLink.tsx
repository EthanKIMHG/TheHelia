'use client'

import Link from 'next/link'
import { useContext, type ComponentProps } from 'react'
import { NavigationTransition } from '../PageTransition'

export function TransitionLink({ onClick, ...props }: ComponentProps<typeof Link>) {
  const navigate = useContext(NavigationTransition)
  return (
    <Link {...props} onClick={event => {
      onClick?.(event)
      const anchor = event.currentTarget
      if (!navigate || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.altKey || event.shiftKey || anchor.hasAttribute('download') ||
        (anchor.target && anchor.target !== '_self') || anchor.origin !== location.origin ||
        anchor.pathname === location.pathname || !/^\/(ko|en)(\/|$)/.test(anchor.pathname) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return

      event.preventDefault()
      navigate(anchor.pathname + anchor.search + anchor.hash, props.replace, props.scroll)
    }} />
  )
}
