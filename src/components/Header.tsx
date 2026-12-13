'use client'

import { HeliaLogo } from '@/components/common/HeliaLogo'
import Link from 'next/link'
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
  const [open, setOpen] = useState(false)
  const showMenu = (): void => {
    dialog.current?.showModal()
    setOpen(true)
  }
  const [scrolled, setScrolled] = useState(false)
  const items = getLocalizedNavItems(locale)
  const close = (): void => dialog.current?.close()

  useEffect(() => {
    const update = (): void => setScrolled(window.scrollY > 36)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    close()
    if (!rest && new URLSearchParams(window.location.search).get('menu') === 'cinema') showMenu()
  }, [rest, path])

  const brand = <Link href={`/${locale}`} onClick={close} className={styles.brand}
    aria-label={ko ? '더헬리아 홈' : 'The Helia home'}>
    <HeliaLogo variant="wordmark" className={styles.logo} />
  </Link>
  const language = (
    <Link href={`/${ko ? 'en' : 'ko'}${rest}`} onClick={close}
      aria-label={ko ? 'Switch to English' : '한국어로 전환'}>{ko ? 'EN' : 'KO'}</Link>
  )
  const actions = (
    <div className={styles.actions}>
      {language}
      <Link href={`/${locale}/reservation`} onClick={close}>{ko ? '방문 상담' : 'Visit us'}</Link>
    </div>
  )
  return (
    <>
      <header data-home="true" className={styles.bar} data-overlay={!rest && !scrolled}>
        <div className={styles.start}>
          <button type="button" className={styles.toggle} aria-haspopup="dialog"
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
      <dialog data-home="true" ref={dialog} className={styles.menu}
        onClose={event => setOpen(event.currentTarget.open)} aria-label={ko ? '전체 메뉴' : 'Menu'}>
        <div className={styles.bar}>
          <button className={styles.toggle} onClick={close} aria-label={ko ? '메뉴 닫기' : 'Close menu'}>
            <span aria-hidden /> <span>CLOSE</span>
          </button>
          {brand}
          {actions}
        </div>
        {open && <HotelMenu locale={locale} items={items} close={close} />}
      </dialog>
    </>
  )
}
