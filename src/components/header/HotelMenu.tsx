import { motion, stagger, useReducedMotion, type Variants } from 'framer-motion'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { useContent } from '@/context/content'
import type { Locale, NavItem, NavSubItem } from './types'
import s from './HotelMenu.module.css'

const ease = [.22, .68, .24, 1] as const
const panel: Variants = {
  hidden: { clipPath: 'inset(0 97% 96% 0 round 4px)' },
  visible: { clipPath: 'inset(0 0% 0% 0 round 4px)', transition: { duration: .65, ease: [.55, 0, .12, 1] } },
  // Keep the paper still under the rising curtain during a route change.
  exit: (navigating: boolean) => navigating
    ? { opacity: 1, transition: { duration: .66 } }
    : { clipPath: 'inset(0 97% 96% 0 round 4px)', transition: { delay: .32, duration: .4, ease: [.7, 0, .35, 1] } },
}

const titles: Variants = {
  visible: { transition: { delayChildren: stagger(.09, { startDelay: .36 }) } },
  exit: { transition: { delayChildren: stagger(.035, { from: 'last', startDelay: .065 }) } },
}
const secondary: Variants = {
  visible: { transition: { delayChildren: stagger(.037, { startDelay: .99 }) } },
  exit: { transition: { delayChildren: stagger(.018, { from: 'last' }) } },
}
const focus: Variants = {
  hidden: { opacity: 0, filter: 'blur(13px)', y: 9 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: .47, ease } },
  exit: { opacity: 0, filter: 'blur(9px)', y: -4, transition: { duration: .21, ease: 'easeIn' } },
}
const photograph: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { delay: .32, duration: .58, ease } },
  exit: { opacity: 0, y: -5, transition: { delay: .14, duration: .25 } },
}

type Group = 'menu-rooms' | 'menu-care'
const roomViews: Record<string, string> = {
  vip: '/img/retreat/room/vip_livingroom2.webp',
  vvip: '/img/retreat/room/vvip_window.webp',
  prestige: '/img/retreat/room/prestige_livingroom1.webp',
}

function GalleryLayer({ group, entries, locale, base, active, onShown }: {
  group: Group | null
  entries: NavSubItem[]
  locale: Locale
  base: boolean
  active: boolean
  onShown: () => void
}) {
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(base)
  const isCare = group === 'menu-care'
  const show = () => setReady(true)

  return (
    <motion.div className={s.gallery} inert={!active || !ready} initial={false}
      animate={{ opacity: ready ? 1 : 0, filter: ready ? 'blur(0px)' : 'blur(6px)' }}
      transition={{ duration: reduced ? 0 : .46, ease }}
      onAnimationComplete={() => { if (ready && !base && active) onShown() }}>
      {entries.map((page, index) => {
        const photo = group === 'menu-rooms' ? roomViews[page.id]
          : page.id === 'prestige' ? '/img/retreat/room/prestige_livingroom3.webp'
          : page.previewImage?.src
        if (!photo) return null
        const caption = isCare ? page.label : (page.id === 'prestige' ? 'Prestige' : page.label) + ' Suite'
        return (
          <div key={page.id}>
            <Link href={page.href} prefetch={false}>
              <span className={s.frame}>
                <Image src={photo} fill alt="" quality={88}
                  sizes="(max-width: 700px) 90vw, (max-width: 1100px) 620px, 50vw"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onLoad={index === 0 ? show : undefined} onError={index === 0 ? show : undefined} />
              </span>
              <span className={isCare && locale === 'ko' ? s.korean : undefined}
                lang={isCare ? locale : 'en'}>{caption}</span>
            </Link>
          </div>
        )
      })}
    </motion.div>
  )
}

type Props = {
  locale: Locale
  items: NavItem[]
  language: ReactNode
  onClose: () => void
}

export default function HotelMenu({ locale, items, language, onClose }: Props) {
  const path = usePathname()
  const reduced = useReducedMotion()
  const [expanded, setExpanded] = useState<Group | null>(null)
  // Leave the last gallery in place until the incoming lead photo has decoded and faded in.
  const [shown, setShown] = useState<Group | null>(null)
  const galleries = expanded === shown ? [shown] : [shown, expanded]
  const closeButton = useRef<HTMLButtonElement>(null)
  const { phone, instagram } = useContent().contact
  const ko = locale === 'ko'
  const pages = Object.fromEntries(items.flatMap(group => group.sub ?? []).map(page => [page.id, page]))
  const rooms = items.find(item => item.id === 'room&suites')?.sub ?? []
  const care = items.find(item => item.id === 'service')?.sub?.filter(page => page.id !== 'dining') ?? []

  useLayoutEffect(() => { closeButton.current?.focus({ preventScroll: true }) }, [])

  function link(page: NavSubItem, title = page.label) {
    return <Link href={page.href} aria-current={page.href === path ? 'page' : undefined}
      prefetch={false}>{title}</Link>
  }

  function group(id: Group, title: string, children: NavSubItem[]) {
    const active = expanded === id
    return (
      <motion.li variants={focus}>
        <button aria-controls={id} aria-expanded={active} onClick={() => setExpanded(active ? null : id)}>
          {title}<span aria-hidden className={s.plus} />
        </button>
        <motion.div id={id} inert={!active} initial={false}
          animate={{ height: active ? 'auto' : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : .32, ease }} className={s.details}>
          <ul lang={locale}>
            {children.map(page => <li key={page.id}>{link(page)}</li>)}
          </ul>
        </motion.div>
      </motion.li>
    )
  }

  return (
    <motion.div className={s.shade} lang={locale}
      initial={reduced ? false : 'hidden'} animate="visible" exit={reduced ? undefined : 'exit'}
      variants={{
        hidden: { backgroundColor: 'rgba(38,36,23,0)' },
        visible: { backgroundColor: 'rgba(38,36,23,.48)', transition: { duration: .52 } },
        exit: (navigating: boolean) => ({
          backgroundColor: 'rgba(38,36,23,0)', transition: { delay: navigating ? .62 : .26, duration: navigating ? .06 : .45 },
        }),
      }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <motion.div className={s.panel} variants={panel}>
        <nav className={s.navigation} aria-label={ko ? '주요 메뉴' : 'Main navigation'}>
          <motion.div className={s.tools} variants={photograph}>
            <button ref={closeButton} onClick={onClose} aria-label={ko ? '메뉴 닫기' : 'Close menu'}>CLOSE</button>
            {language}
          </motion.div>
          <motion.ul className={s.titles} lang="en" variants={titles}>
            <motion.li variants={focus}>{link(pages.about, 'The Helia')}</motion.li>
            {group('menu-rooms', 'Rooms & Suites', rooms)}
            {group('menu-care', 'Care & Spa', care)}
            <motion.li variants={focus}>{link(pages.dining, 'Dining')}</motion.li>
            <motion.li variants={focus}>{link(pages['reservation-overview'], 'Reservation')}</motion.li>
            <motion.li variants={focus}>{link(pages.price, 'Price')}</motion.li>
            <motion.li variants={focus}>{link(pages.faq, 'FAQ')}</motion.li>
          </motion.ul>
          <motion.ul className={s.secondary} variants={secondary}>
            {['guest-reviews', 'location'].map(id =>
              <motion.li key={id} variants={focus}>{link(pages[id])}</motion.li>)}
            <motion.li variants={focus}><a href={`tel:${phone}`}>{phone}</a></motion.li>
            <motion.li variants={focus}>
              <a href={`https://www.instagram.com/${instagram.slice(1)}/`} target="_blank" rel="noopener noreferrer">Instagram</a>
            </motion.li>
            <motion.li variants={focus}><Link href={`/${locale}`}>{ko ? '홈' : 'Home'}</Link></motion.li>
          </motion.ul>
        </nav>
        <motion.aside className={s.photos} variants={photograph}
          aria-label={expanded === 'menu-care' ? (ko ? '케어 둘러보기' : 'Explore our care services')
            : (ko ? '객실 둘러보기' : 'Explore our rooms')}>
          {galleries.map(group => (
            <GalleryLayer key={group ?? 'default'} group={group} locale={locale}
              entries={group === 'menu-care' ? care : rooms}
              active={expanded === group} base={shown === group} onShown={() => setShown(group)} />
          ))}
        </motion.aside>
      </motion.div>
    </motion.div>
  )
}
