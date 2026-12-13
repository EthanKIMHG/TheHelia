'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useLayoutEffect, useRef, type ReactNode } from 'react'
import s from './PageTransition.module.css'

type Navigate = (href: string, replace?: boolean, scroll?: boolean) => void
export const NavigationTransition = createContext<Navigate | null>(null)

// This layer lives above the locale layouts so switching languages also keeps the curtain.
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const curtain = useRef<HTMLDialogElement>(null)
  const pending = useRef<Animation | null>(null)
  const timeout = useRef<number | undefined>(undefined)

  const reset = useCallback(() => {
    window.clearTimeout(timeout.current)
    pending.current?.cancel()
    pending.current = null
    curtain.current?.close()
  }, [])

  const reveal = useCallback(() => {
    const layer = curtain.current
    if (!layer?.open) return
    window.clearTimeout(timeout.current)
    pending.current?.cancel()
    layer.dataset.phase = 'reveal'
    const compact = matchMedia('(max-width: 960px)').matches
    const animation = layer.animate(
      [{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }],
      { delay: compact ? 75 : 160, duration: compact ? 490 : 710, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }
    )
    pending.current = animation
    animation.onfinish = reset
  }, [reset])

  useLayoutEffect(() => { reveal() }, [pathname, reveal])
  useLayoutEffect(() => {
    const restored = (event: PageTransitionEvent) => {
      if (event.persisted) reset()
    }
    window.addEventListener('pageshow', restored)
    return () => {
      window.removeEventListener('pageshow', restored)
      reset()
    }
  }, [reset])

  const navigate = useCallback<Navigate>((href, replace, scroll) => {
    const layer = curtain.current
    if (layer?.open) return
    const commit = () => {
      if (replace) router.replace(href, { scroll })
      else router.push(href, { scroll })
    }
    if (!layer?.showModal || !layer.animate) return commit()
    // A modal stays above the open menu until the new route is ready.
    layer.dataset.phase = 'cover'
    layer.showModal()
    const animation = layer.animate(
      [{ clipPath: 'inset(100% 0 0)' }, { clipPath: 'inset(0)' }],
      { duration: matchMedia('(max-width: 960px)').matches ? 440 : 620, easing: 'cubic-bezier(.65,0,.2,1)' }
    )
    pending.current = animation
    animation.onfinish = () => {
      // Release the UI even if the destination fails to commit.
      timeout.current = window.setTimeout(reveal, 4500)
      commit()
    }
    router.prefetch(href)
  }, [router, reveal])

  return (
    <NavigationTransition.Provider value={navigate}>
      {children}
      <dialog ref={curtain} className={s.curtain} data-lenis-prevent onCancel={reset}
        aria-label={pathname.startsWith('/ko') ? '페이지 이동 중' : 'Loading page'}>
        <span aria-hidden className={s.mark} />
      </dialog>
    </NavigationTransition.Provider>
  )
}
