'use client'

import Image from 'next/image'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { type ReactNode } from 'react'
import { getSubPageContent } from './header/nav-data'
import type { Locale } from './header/types'
import { BedUpgradeNoticeModal } from './common/BedUpgradeNoticeModal'
import editorial from './ui/EditorialPages.module.css'
import s from './ui/Detail.module.css'

type Detail = {
  title: [string, string]
  ko: string
  en: string
  facts?: string
  photo?: string
  focus?: string
}

const rooms = ['/room-suites/vip', '/room-suites/vvip', '/room-suites/prestige']
const care = ['/service/infant-room', '/service/baby-spa', '/service/helia-spa', '/service/moms-class']
const pages: Record<string, Detail> = {
  '/room-suites/vip': {
    title: ['VIP', 'Suite'], facts: '28 m²', photo: '/img/headerpreview/vip.webp',
    ko: '도시가 내다보이는 창가와 퀸 모션베드, 안마의자가 있는 아늑한 객실입니다.',
    en: 'A quiet room overlooking the city with an adjustable queen bed and a massage chair.',
  },
  '/room-suites/vvip': {
    title: ['VVIP', 'Suite'], facts: '33 m²', focus: '65% 70%',
    ko: '넓은 창으로 들어오는 햇살을 느끼며 템퍼 킹 모션베드에서 쉬어 가세요.',
    en: 'A light-filled room with wide windows and a king-size adjustable Tempur bed.',
  },
  '/room-suites/prestige': {
    title: ['Prestige', 'Suite'], facts: '43 m²', photo: '/img/retreat/room/prestige_livingroom3.webp',
    ko: '독립된 침실과 거실이 있어 배우자와 함께 지내면서도 편안히 쉴 수 있습니다.',
    en: 'Separate living and sleeping spaces give you and your spouse time together and room to rest.',
  },
  '/service/infant-room': {
    title: ['Newborn', 'Care'], focus: '73% center',
    ko: '신생아실 1실과 2실 모두 통창과 24시간 젤리캠으로 아기를 만나실 수 있습니다.',
    en: 'In both Nursery 1 and Nursery 2, you can see your baby through wide windows or check in anytime with JellyCam.',
  },
  '/service/baby-spa': {
    title: ['Baby', 'Spa'], focus: '71% 45%',
    ko: '따뜻한 물에 몸을 맡긴 아기와 눈을 맞추고, 작은 몸을 받쳐 씻기는 법을 배워보세요.',
    en: 'Share a quiet moment in warm water and learn how to hold and bathe your baby.',
  },
  '/service/helia-spa': {
    title: ['Helia', 'Spa'], focus: '60% center',
    ko: '출산 전후의 몸 상태와 그날의 컨디션에 맞춰 나에게 필요한 관리를 선택하세요.',
    en: 'Find a treatment that feels right for you before and after birth.',
  },
  '/service/moms-class': {
    title: ['Moms’', 'Class'], focus: '65% center',
    ko: '수유부터 목욕까지, 집에서 아기를 돌보는 데 필요한 일들을 하나씩 익힙니다.',
    en: 'From feeding to bathing, practise the everyday skills you will need at home.',
  },
  '/the-helia/about': {
    title: ['The', 'Helia'],
    ko: '엄마가 편안히 쉬고, 아기와 천천히 가까워지는 두 사람만의 시간을 지킵니다.',
    en: 'A place to rest after birth, hold your baby and grow closer at your own pace.',
  },
  '/reservation': {
    title: ['Plan', 'Your Visit'], focus: '50% 65%',
    ko: '방문 상담을 예약하고 객실과 케어 프로그램을 직접 살펴보세요.',
    en: 'Book a personal tour to explore the rooms and learn about our care programmes.',
  },
  '/reservation/price': {
    title: ['Room', 'Rates'],
    ko: '2주 기준 객실 요금과 등급별로 포함되는 서비스를 비교해 보세요.',
    en: 'Compare rates and included services for a two-week stay.',
  },
  '/stories/guest-reviews': {
    title: ['Guest', 'Stories'],
    ko: '더헬리아에 머문 가족들이 직접 기록한 객실과 돌봄, 일상의 이야기입니다.',
    en: 'Personal accounts of the rooms, care and daily life at The Helia, written by our guests.',
  },
  '/stories/faq': {
    title: ['Guest', 'Guide'],
    ko: '예약과 입실 준비부터 보호자 방문, 조리원 생활까지 자주 묻는 질문을 모았습니다.',
    en: 'Answers to common questions about reservations, packing, visits and everyday life at The Helia.',
  },
}

export function SubPageTemplate({ path, localeOverride: locale, heroImageSrc, heroImageAlt, customHeader, children }: {
  path: string
  localeOverride: Locale
  heroImageSrc?: string
  heroImageAlt?: string
  customHeader?: ReactNode
  children?: ReactNode
}) {
  const primary = getSubPageContent(path, locale)
  if (!primary) return null
  const ko = locale === 'ko'
  const detail = pages[path] ?? { title: [primary.title, ''], ko: primary.description, en: primary.description }
  const suite = rooms.includes(path)
  const group = suite ? rooms : care.includes(path) ? care : []
  const compact = ['/reservation/price', '/stories/faq', '/stories/guest-reviews'].includes(path)
  const visit = path === '/reservation'
  const about = path === '/the-helia/about'
  const cover = detail.photo ?? heroImageSrc ?? primary.imageSrc
  const precompressedCover = ['/room-suites/vvip', '/service/infant-room', '/service/helia-spa', '/service/moms-class'].includes(path) && cover.endsWith('.webp')
  const variant = compact ? 'compact' : visit ? 'visit' : group.length || about ? 'panorama' : 'spread'
  const category = suite ? 'Rooms & Suites' : group.length ? 'Mother & Baby' :
    path.includes('/stories/') ? 'Stories' : path === '/the-helia/about' ? 'Our Philosophy' : 'Visit The Helia'
  const cta = suite ? (ko ? '객실 요금 비교' : 'Compare rates') :
    visit ? (ko ? '상담 예약 방법' : 'How to book') :
    about ? (ko ? '공간 둘러보기' : 'Our spaces') :
    ko ? '자세히 보기' : 'Explore'
  return (
    <div id="top" className={`${editorial.page} ${s.detail}`} data-layout={variant} data-path={path}>
      {customHeader ?? <header className={s.cover}>
        <div className={s.intro}>
          <div className={s.category}>{category}{detail.facts && <span>{detail.facts}</span>}</div>
          <h1>
            <span lang="en">{detail.title[0]} <em>{detail.title[1]}</em></span>
            {ko && !suite && !about && <span className={s.name}>{path === '/stories/faq' ? '자주 묻는 질문' : primary.title}</span>}
          </h1>
          <p>{detail[locale]}</p>
          {!compact && (suite ?
            <Link className={s.action} href={`/${locale}/reservation/price`}>{cta}<ArrowUpRight aria-hidden /></Link> :
            <a className={s.action} href="#details">{cta}<ArrowDown aria-hidden /></a>)}
        </div>
        {!compact && <div className={s.photo}>
          <Image fill priority src={cover} unoptimized={precompressedCover}
            alt={heroImageAlt ?? primary.imageAlt}
            sizes={path === '/service/baby-spa' ? '(max-width: 760px) 840px, 100vw' :
              variant === 'panorama' ? '100vw' : '(max-width: 760px) 100vw, 70vw'}
            quality={91} style={{ objectPosition: detail.focus }} />
        </div>}
      </header>}
      {group.length > 0 && <nav className={s.tabs} aria-label={ko ? suite ? '객실 선택' : '케어 프로그램' : category}>
        {group.map(url => (
          <Link key={url} href={`/${locale}${url}`}
            aria-current={path === url ? 'page' : undefined}>
            {suite ? pages[url].title[0] : ko ? getSubPageContent(url, locale)?.title : pages[url].title.join(' ')}
          </Link>
        ))}
      </nav>}
      {about && <nav className={s.tabs} aria-label={ko ? '더헬리아 소개' : 'About The Helia'}>
        <a href="#spaces">{ko ? '공간 소개' : 'Our spaces'}</a>
        <a href="#tour">{ko ? '영상과 가상 투어' : 'Film & tour'}</a>
        <a href="#daily-life">{ko ? '하루 일과' : 'Daily life'}</a>
        <Link href={`/${locale}/the-helia/location`}>{ko ? '오시는 길' : 'Directions'} <ArrowUpRight size={15} aria-hidden /></Link>
      </nav>}
      <div className={s.body} id="details">
        {children}
        {ko && path === '/reservation/price' && <BedUpgradeNoticeModal triggerClass={s.bedNotice} />}
      </div>
      {path !== '/reservation' && <aside className={s.end}>
        <span lang="en">Plan <em>Your Visit</em></span>
        <div>
          <Link href={`/${locale}${path === '/reservation/price' ? '/the-helia/location' : '/reservation/price'}`}>
            {path === '/reservation/price' ? ko ? '오시는 길' : 'Directions' : ko ? '객실 요금' : 'Room rates'} <ArrowUpRight />
          </Link>
          <Link href={`/${locale}/reservation`}>{ko ? '방문 상담' : 'Book a visit'} <ArrowUpRight /></Link>
        </div>
      </aside>}
    </div>
  )
}
