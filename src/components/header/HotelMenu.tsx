import { LandingPhoto } from '@/components/home/LandingPhoto'
import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'

import { FOOTER_CONTENT } from '@/components/footer/footer-data'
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
  'guest-reviews': '/img/main/homepage_8.jpg',
}

type Props = {
  locale: Locale
  items: NavItem[]
  close: () => void
}

export default function HotelMenu({ locale, items, close }: Props) {
  const [target, setTarget] = useState(entrance)
  const [src, setSrc] = useState(entrance)
  const { phone, instagram } = FOOTER_CONTENT[locale].contact
  const preview = (sub: NavSubItem): void => {
    const image = landscape[sub.id] ?? sub.previewImage?.src ?? entrance
    setTarget(image)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setSrc(target), 100)
    return () => window.clearTimeout(timer)
  }, [target])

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
