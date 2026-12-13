'use client'

import { useSiteMotion } from '@/components/common/SiteMotion'
import { useLayoutEffect, useRef } from 'react'
import { ReactLenis, type LenisRef } from 'lenis/react'

// Keep native touch, keyboard and anchor behaviour. This controller only mounts on the landing page.
const options = {
  lerp: .115,
  smoothWheel: true,
  syncTouch: false,
  prevent: (node: HTMLElement) => node.tagName === 'DIALOG' || node.hasAttribute('data-lenis-prevent'),
}

export function SmoothScroll() {
  const { reduced } = useSiteMotion()
  const controller = useRef<LenisRef>(null)

  // Finish native scroll before teardown so its idle callback can't restore classes on the next page.
  useLayoutEffect(() => {
    return () => controller.current?.lenis?.stop()
  }, [])

  return reduced ? null : <ReactLenis ref={controller} root options={options} />
}
