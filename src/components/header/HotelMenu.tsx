import { useSiteMotion } from '@/components/common/SiteMotion'
import { LandingPhoto } from '@/components/home/LandingPhoto'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'

import { useContent } from '@/context/content'
import type { Locale, NavItem, NavSubItem } from './types'
import s from './HotelMenu.module.css'

const titles: Record<string, ReactNode> = {
  'the-helia': <>The <em>Helia</em></>,
  'room&suites': <>Rooms <em>&amp; Suites</em></>,
  service: <>Care <em>&amp; Spa</em></>,
  reservation: <>Reservation</>,
  stories: <em>Stories</em>,
}

const entrance = '/img/main/homepage_1.jpg'
const landscape: Record<string, string> = {
  location: entrance,
  'helia-spa': '/img/spa/us/after-6.jpg',
  'reservation-overview': '/img/main/homepage_2.jpg',
  price: '/img/retreat/room/prestige5.webp',
  'guest-reviews': '/img/main/homepage_8.webp',
}

type Props = {
  locale: Locale
  items: NavItem[]
  close: () => void
}

export default function HotelMenu({ locale, items, close }: Props) {
  const { reduced } = useSiteMotion()
  const [target, setTarget] = useState(entrance)
  const [src, setSrc] = useState(entrance)
  const { phone, instagram } = useContent().contact
  const preview = (sub: NavSubItem): void => {
    if (reduced) return
    const image = landscape[sub.id] ?? sub.previewImage?.src ?? entrance
    setTarget(image)
  }

  useEffect(() => {
    if (reduced || target === src) return
    const timer = window.setTimeout(() => setSrc(target), 100)
    return () => window.clearTimeout(timer)
  }, [target, src, reduced])

  return (
    <div className={s.stage}>
      <div className={s.photo} aria-hidden>
        <LandingPhoto src={src} alt="" sizes="100vw" quality={86} eager />
      </div>
      <nav className={s.list} lang={locale} aria-label={locale === 'ko' ? '주요 메뉴' : 'Main navigation'}>
        {items.map(item => (
          <section key={item.id}>
            <h2 lang="en"><span>{titles[item.id] ?? item.label}</span></h2>
            <div className={s.links}>
              {item.sub?.map(sub => (
                <Link key={sub.id} href={sub.href} onClick={close} prefetch={false}
                  onPointerEnter={event => { if (event.pointerType === 'mouse') preview(sub) }}
                  onFocus={() => preview(sub)}>
                  {sub.label}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </nav>
      <div className={s.contact}>
        <a href={`tel:${phone}`}>{phone}</a>
        <a href={`https://www.instagram.com/${instagram.slice(1)}/`} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
      </div>
    </div>
  )
}
