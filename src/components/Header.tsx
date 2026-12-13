'use client'

import { HeliaLogo } from '@/components/common/HeliaLogo'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { useThemeLocale } from '@/context/theme-locale-context'
import { getLocalizedNavItems } from './header/nav-data'
import HotelMenu from './header/HotelMenu'
import styles from './header/Navigation.module.css'

export default function Header(): React.JSX.Element {
  const { locale } = useThemeLocale()
  const path = usePathname()
  const rest = path.slice(3)
  const ko = locale === 'ko'
  const dialog = useRef<HTMLDialogElement>(null)
  const [phase, setPhase] = useState<'open' | 'closed' | 'navigating'>('closed')
  const open = phase === 'open'
  const [scrolled, setScrolled] = useState(false)
  const showMenu = (): void => {
    dialog.current?.showModal()
    setPhase('open')
  }
  const close = (): void => setPhase('closed')

  useEffect(() => {
    const update = (): void => setScrolled(window.scrollY > 36)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    close()
    dialog.current?.close()
    if (!rest && new URLSearchParams(window.location.search).get('menu') === 'cinema') showMenu()
  }, [rest, path])

  const brand = <Link href={`/${locale}`} className={styles.brand}
    aria-label={ko ? '더헬리아 홈' : 'The Helia home'}>
    <HeliaLogo variant="wordmark" className={styles.logo} />
  </Link>
  const language = (
    <Link href={`/${ko ? 'en' : 'ko'}${rest}`}
      aria-label={ko ? 'Switch to English' : '한국어로 전환'}>{ko ? 'EN' : 'KO'}</Link>
  )
  const actions = (
    <div className={styles.actions}>
      {language}
      <Link href={`/${locale}/reservation`}>{ko ? '방문 상담' : 'Visit us'}</Link>
    </div>
  )
  return (
    <>
      <header data-home="true" className={styles.bar} data-overlay={!rest && !scrolled}>
        <div className={styles.start}>
          <button type="button" className={styles.toggle} aria-haspopup="dialog" aria-expanded={open} aria-controls="site-menu"
            aria-label={ko ? '메뉴 열기' : 'Open menu'} onClick={showMenu}>
            <span aria-hidden /> <span>MENU</span>
          </button>
          {!rest && <nav className={styles.quick} aria-label={ko ? '홈 바로가기' : 'On this page'}>
            <a href="#rooms">{ko ? '객실' : 'Rooms'}</a>
            <a href="#care">{ko ? '케어' : 'Care'}</a>
            <a href="#dining">{ko ? '식사' : 'Dining'}</a>
            <a href="#day">{ko ? '하루 일과' : 'A day here'}</a>
          </nav>}
        </div>
        {brand}
        {actions}
      </header>
      <dialog id="site-menu" ref={dialog} className={styles.menu} data-lenis-prevent
        aria-label={ko ? '전체 메뉴' : 'Menu'}
        onCancel={event => { event.preventDefault(); close() }}
        onClose={event => { if (!event.currentTarget.open) close() }}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          const link = (event.target as Element).closest('a')
          if (link?.origin === location.origin) setPhase(link.pathname === path ? 'closed' : 'navigating')
        }}>
        <AnimatePresence custom={phase === 'navigating'} onExitComplete={() => dialog.current?.close()}>
          {open && <HotelMenu key="menu" locale={locale} items={getLocalizedNavItems(locale)}
            language={language} onClose={close} />}
        </AnimatePresence>
      </dialog>
    </>
  )
}
