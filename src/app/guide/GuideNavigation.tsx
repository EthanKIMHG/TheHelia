'use client'

import { useEffect } from 'react'

// Keep the same fragment links usable when scripts or native dialogs are unavailable.
export function connectGuide(): () => void {
  const main = document.getElementById('guide')
  if (!main || !window.HTMLDialogElement?.prototype.showModal) return () => {}
  main.dataset.enhanced = ''
  let current: HTMLDialogElement | null = null
  let opener: HTMLAnchorElement | null = null

  function sync(): void {
    const target = document.getElementById(location.hash.slice(1))
    if (current && current === target) return
    if (current) {
      current.close()
      current = null
      opener?.focus({ preventScroll: true })
      opener = null
    }
    if (target instanceof HTMLDialogElement && main?.contains(target)) {
      current = target
      target.showModal()
      target.scrollTop = 0
    }
  }

  function dismiss(): void {
    if (history.state?.guideSheet) history.back()
    else {
      history.replaceState(history.state, '', location.pathname + location.search)
      sync()
    }
  }

  function click(event: MouseEvent): void {
    const node = event.target
    if (!(node instanceof Element) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = node.closest('a')
    if (current && (node === current || link?.hash === '#guide')) {
      event.preventDefault()
      dismiss()
    } else if (link && document.getElementById(link.hash.slice(1)) instanceof HTMLDialogElement) {
      event.preventDefault()
      opener = link
      history.pushState({ guideSheet: true }, '', link.hash)
      sync()
    }
  }

  function cancel(event: Event): void {
    if (event.target === current) {
      event.preventDefault()
      dismiss()
    }
  }

  main.addEventListener('click', click)
  main.addEventListener('cancel', cancel, true)
  window.addEventListener('popstate', sync)
  window.addEventListener('hashchange', sync)
  sync()
  return () => {
    main.removeEventListener('click', click)
    main.removeEventListener('cancel', cancel, true)
    window.removeEventListener('popstate', sync)
    window.removeEventListener('hashchange', sync)
    current?.close()
    delete main.dataset.enhanced
  }
}

export default function GuideNavigation(): null {
  useEffect(connectGuide, [])
  return null
}
