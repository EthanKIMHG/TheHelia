'use client'

import { useSiteMotion } from '@/components/common/SiteMotion'
import { motion, scroll, useMotionValueEvent, useTransform, wrap } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Columns3, RectangleHorizontal } from 'lucide-react'
import Image from 'next/image'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { useEffect, useRef, useState, type ReactNode } from 'react'

import type { Locale } from '@/components/header/types'
import { useContent } from '@/context/content'
import { vvipBedroom } from '@/lib/cms/facilities'
import { HomeNotice } from '@/components/common/HomeNotice'
import { FOOTER_CONTENT } from '@/components/footer/footer-data'
import { REVIEWS } from '@/components/stories/reviews'
import { BedUpgradeNoticeModal } from '@/components/common/BedUpgradeNoticeModal'
import { AmbientFilm, useAutoplay } from './AmbientFilm'
import { SmoothScroll } from '@/components/common/SmoothScroll'
import { Philosophy, RoomTile, CareOverture } from './HomeScenes'
import scenes from './HomeScenes.module.css'
import { BabySpaTour, SpaMoment, spaMomentCount } from './BabySpaTour'
import { HeliaTable } from './HeliaTable'
import { NurseryChapters, NurseryPhoto, nurseryStopCount } from './NurseryTour'
import { CinematicHero } from './CinematicHero'
import { LandingPhoto } from './LandingPhoto'
import { useLandingReveals, useSceneProgress } from './useLandingReveals'
import c from './Journey.module.css'
import s from './Retreat.module.css'

type HomeProps = { locale: Locale }
const rooms = [
  {
    name: 'VIP', src: '/img/headerpreview/vip.webp', area: 28,
    tileSrc: '/img/retreat/room/vip_livingroom2.webp',
    ko: '도시가 내다보이는 객실에 라클라우드 퀸 모션베드와 안마의자를 갖췄습니다.',
    en: 'A city view, a La Cloud adjustable queen bed and a massage chair.',
  },
  {
    name: 'VVIP', src: vvipBedroom, area: 33,
    ko: '넓은 창 너머로 탁 트인 풍경을 바라보며 템퍼 킹 모션베드에서 쉬어 가세요.',
    en: 'Wide windows frame the open view from your adjustable Tempur king bed.',
  },
  {
    name: 'Prestige', src: '/img/retreat/room/prestige_livingroom3.webp', area: 43,
    ko: '침실과 거실이 나뉜 스위트입니다. 배우자와 함께 지내며 각자의 휴식도 누릴 수 있습니다.',
    en: 'A separate bedroom and living room give you and your spouse space to spend time together and rest independently.',
  },
]

const moments = [
  { ko: '아침', en: 'Morning', src: '/img/retreat/rest.webp',
    alt: { ko: '창가에서 아침 햇살을 받으며 쉬는 엄마', en: 'A mother resting by the window in the morning light' },
    copy: { ko: '제철 식재료로 차린 아침 식사를 마치고 객실에서 아기와 만납니다. 수유 후에는 햇살이 드는 창가에서 잠시 쉬어 가세요.', en: 'After a seasonal breakfast, spend time with your baby in your room. Between feeds, rest by the window in the morning light.' } },
  { ko: '오후', en: 'Afternoon', src: '/img/retreat/class.webp',
    alt: { ko: '아기를 속싸개로 감싸는 법을 배우는 시간', en: 'Learning how to swaddle a newborn' },
    copy: { ko: '점심과 오후 간식 사이, 몸 상태에 맞춰 스파를 받거나 맘스클래스에서 아기 돌보는 법을 배웁니다.', en: 'Between lunch and your afternoon snack, visit the spa or join a class on caring for your newborn.' } },
  { ko: '저녁', en: 'Evening', src: '/img/retreat/evening.webp?v=2',
    alt: { ko: '저녁빛이 비치는 프레스티지 객실의 침대와 아기 침대', en: 'Beds and a bassinet in the Prestige suite at dusk' },
    copy: { ko: '저녁 식사 후에는 아기와 함께 하루를 마무리합니다. 모자동실을 마치고 간식을 드신 뒤 편안하게 잠을 청하세요.', en: 'Spend time together again after dinner, then settle in for an evening snack and a quiet night.' } },
]

function Photo({ src, alt = '', sizes }: { src: string; alt?: string; sizes: string }) {
  return <Image className={s.photo} src={src} alt={alt} fill sizes={sizes} quality={88} draggable={false} />
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className={s.link} href={href}>{children}<ArrowUpRight aria-hidden /></Link>
}

function Rooms({ locale }: HomeProps) {
  const [index, setIndex] = useState(1)
  const [compare, setCompare] = useState(true)
  useEffect(() => {
    if (compare) return
    const compact = window.matchMedia('(max-width: 960px)')
    const showGallery = () => {
      if (compact.matches) setCompare(true)
    }
    showGallery()
    compact.addEventListener('change', showGallery)
    return () => compact.removeEventListener('change', showGallery)
  }, [compare])
  const ko = locale === 'ko'
  const heading = useRef<HTMLDivElement>(null)
  const { reduced } = useSiteMotion()
  const scrollYProgress = useSceneProgress(heading, 'start end', 'center 44%')
  const x = useTransform(scrollYProgress, [0, 1], ['12vw', '0vw'])
  const current = rooms[index]
  const move = (step: number) => setIndex(i => wrap(0, rooms.length, i + step))
  const roomLink = (name: string) => (
    <TextLink href={`/${locale}/room-suites/${name.toLowerCase()}`}>
      {ko ? '객실 둘러보기' : 'Explore the room'}<span className="sr-only"> {name}</span>
    </TextLink>
  )

  return (
    <section className={s.rooms} id="rooms" aria-labelledby="room-title">
      <div ref={heading} className={s.roomHead}>
        <motion.h2 lang="en" id="room-title" style={reduced ? undefined : { x }}>Rooms <em>&amp; Suites</em></motion.h2>
        <div className={s.mode} role="group" aria-label={ko ? '객실 보기 방식' : 'Room layout'}>
          <button aria-pressed={!compare} onClick={() => setCompare(false)}>
            <RectangleHorizontal aria-hidden />{ko ? '객실별 보기' : 'Tour'}
          </button>
          <button aria-pressed={compare} onClick={() => setCompare(true)}>
            <Columns3 aria-hidden />{ko ? '한눈에 보기' : 'Compare'}
          </button>
        </div>
      </div>
      <div>
        {compare ? (
          <div className={scenes.gallery}>
            {rooms.map(item => <RoomTile room={item} key={item.name} locale={locale} />)}
          </div>
        ) : (
          <>
            <motion.div className={s.roomImage} onPanEnd={(_, { offset: { x, y } }) => {
              if (Math.abs(x) > Math.max(55, Math.abs(y))) move(x < 0 ? 1 : -1)
            }}>
              <LandingPhoto className={s.layer} zoom src={current.src} alt={current.name} sizes="94vw" />
              <div className={s.roomCaption} key={current.name}>
                <h3 lang="en">{current.name}</h3>
                <span>{current.area} m²</span>
              </div>
              <div className={s.roomControls}>
                <button onClick={() => move(-1)} aria-label={ko ? '이전 객실' : 'Previous room'}><ArrowLeft /></button>
                <span aria-live="polite"><span className="sr-only">{current.name}</span>0{index + 1} <i /> 03</span>
                <button onClick={() => move(1)} aria-label={ko ? '다음 객실' : 'Next room'}><ArrowRight /></button>
              </div>
            </motion.div>
            <div className={s.options} role="group" aria-label={ko ? '객실 선택' : 'Choose a room'}
              onKeyDown={event => {
                if (event.target instanceof HTMLButtonElement) {
                  const step = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1
                    : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0
                  if (!step) return
                  event.preventDefault()
                  const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
                  const next = wrap(0, rooms.length, buttons.indexOf(event.target) + step)
                  setIndex(next)
                  buttons[next].focus({ preventScroll: true })
                }
              }}>
              {rooms.map((item, i) => (
                <button key={item.name} aria-pressed={i === index} onClick={() => setIndex(i)}>
                  {item.name}
                </button>
              ))}
            </div>
            <div className={s.roomInfo} key={current.name}>
              <p>{current[locale]}</p>
              {roomLink(current.name)}
            </div>
          </>
        )}
      </div>
      <div className={s.rates}>
        {ko && <BedUpgradeNoticeModal triggerClass={s.notice} />}
        <TextLink href={`/${locale}/reservation/price`}>{ko ? '객실별 요금 비교' : 'Compare rates'}</TextLink>
        <TextLink href={`/${locale}/reservation`}>{ko ? '방문 상담' : 'Book a visit'}</TextLink>
      </div>
    </section>
  )
}

const spaPhoto = '/img/spa/us/after-6.jpg'
const programmes = [
  {
    id: 'newborn', title: 'Newborn',
    links: [['infant-room', '신생아실 자세히 보기', 'Explore the nursery']],
  },
  {
    id: 'mother', title: 'Mother', image: spaPhoto,
    name: { ko: '산모를 위한 스파와 수업', en: 'Spa and classes for mothers' },
    body: {
      ko: '그날의 몸 상태에 맞춰 스파에서 쉬어 가세요. 맘스클래스에서는 수유와 아기 돌보기를 익히며 집으로 돌아갈 준비를 합니다.',
      en: 'Take time for a spa treatment tailored to how you feel. Join a class on feeding and caring for your baby as you prepare to go home.',
    },
    links: [['helia-spa', '헬리아 스파', 'Helia Spa'], ['moms-class', '맘스클래스', 'Moms’ Class']],
  },
]

function Programme({ item, locale, tour }: HomeProps & {
  item: typeof programmes[number]
  tour: { index: number; select: (index: number) => void }
}) {
  const article = useRef<HTMLElement>(null)
  const { reduced } = useSiteMotion()
  const scrollYProgress = useSceneProgress(article, 'start end', 'end start')
  const y = useTransform(scrollYProgress, [0, .45, 1], ['12%', '0%', '-8%'])
  const scale = useTransform(scrollYProgress, [0, .65], [1.16, 1])
  return (
    <article ref={article} className={c.programme} id={item.id} data-nursery={item.id === 'newborn' || undefined}>
      <div className={c.inlinePhoto}>
        <motion.div style={reduced ? undefined : { scale }}>
          {item.image ? <Photo src={item.image} sizes="100vw" /> : <NurseryPhoto locale={locale} {...tour} />}
        </motion.div>
      </div>
      <motion.div className={c.copy} style={reduced || !item.image ? undefined : { y }}>
        <h3 lang="en">{item.title} <em>Care</em></h3>
        {item.name ? <>
          <h4>{item.name[locale]}</h4>
          <p>{item.body[locale]}</p>
        </> : <NurseryChapters locale={locale} {...tour} />}
        <div className={s.links}>
          {item.links.map(([path, ko, en]) => (
            <TextLink key={path} href={`/${locale}/service/${path}`}>{locale === 'ko' ? ko : en}</TextLink>
          ))}
        </div>
      </motion.div>
    </article>
  )
}

// Only a pinned desktop article has extra space for scroll-driven steps.
function hasTourRange(track: HTMLElement) {
  const article = track.firstElementChild
  return article && track.clientHeight > article.clientHeight
}

function useCareTour(count: number) {
  const { reduced } = useSiteMotion()
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const target = track.current
    if (reduced || !target) return
    let last = -1
    return scroll((_, info) => {
      if (!hasTourRange(target)) return
      const step = Math.min(count - 1, Math.floor(info.y.progress * count))
      if (step !== last) {
        last = step
        setIndex(step)
      }
    }, { target, offset: ['start start', 'end end'] })
  }, [count, reduced])

  function select(i: number) {
    setIndex(i)
    const target = track.current
    if (reduced || !target || index === i || !hasTourRange(target)) return
    // Keep the next wheel or touch gesture in sync after a direct selection.
    const { top, height } = target.getBoundingClientRect()
    const range = height - window.innerHeight
    if (top <= 0 && -top <= range) {
      window.scrollTo({ top: window.scrollY + top + range * (i + .5) / count, behavior: 'instant' })
    }
  }

  return { track, index, select }
}

function Care({ locale }: HomeProps) {
  const { track: nursery, ...tour } = useCareTour(nurseryStopCount)
  const { track: babySpa, ...spaTour } = useCareTour(spaMomentCount)
  const spa = { ...spaTour, locale }
  const mother = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLDivElement>(null)
  const { reduced, clipPath } = useLandingReveals(ref, 16, 10)
  const scrollYProgress = useSceneProgress(ref, 'start start', 'end end')
  const spaArrival = useSceneProgress(babySpa, 'start 72%', 'start 24%')
  const motherArrival = useSceneProgress(mother, 'start 72%', 'start 24%')
  const spaWipe = useTransform(spaArrival, [0, 1], ['inset(100% 0 0)', 'inset(0% 0 0)'])
  const wipe = useTransform(motherArrival, [0, 1], ['inset(100% 0 0)', 'inset(0% 0 0)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const incoming = useTransform(scrollYProgress, [0, 1], [1.18, 1])
  return (
    <section className={c.care} id="care" aria-labelledby="care-title">
      <CareOverture />
      <motion.div ref={ref} id="care-programs" className={c.programmes} style={{ clipPath }}>
        {!reduced && <div className={c.stage} aria-hidden="true">
          <motion.div style={{ scale }}>
            <NurseryPhoto locale={locale} {...tour} />
          </motion.div>
          <motion.div style={{ clipPath: spaWipe }}>
            <SpaMoment {...spa} />
          </motion.div>
          <motion.div className={c.wipe} style={{ clipPath: wipe }}>
            <motion.div style={{ scale: incoming }}>
              <Photo src={spaPhoto} sizes="72vw" />
            </motion.div>
          </motion.div>
        </div>}
        <div>
          <div ref={nursery} className={c.tourTrack}>
            <Programme item={programmes[0]} locale={locale} tour={tour} />
          </div>
          <div ref={babySpa} className={c.tourTrack}>
            <BabySpaTour {...spa} />
          </div>
          <div ref={mother}>
            <Programme item={programmes[1]} locale={locale} tour={tour} />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Day({ locale }: HomeProps) {
  const [index, setIndex] = useState(0)
  const frame = useRef<HTMLElement>(null)
  const { reduced, clipPath } = useLandingReveals(frame, 13, 10)
  const autoplay = useAutoplay()
  const stage = useRef<HTMLDivElement>(null)
  const time = useSceneProgress(frame, 'start start', 'end end')
  const scale = useTransform(time, [0, 1], [1, 1.09])
  const progress = useTransform(time, [0, 1], [.025, 1])
  const part = moments[index]

  // Only the desktop timeline has a sticky scroll range.
  const distance = () => frame.current && stage.current ? frame.current.offsetHeight - stage.current.offsetHeight : 0

  useMotionValueEvent(time, 'change', value => {
    if (!reduced && distance() > 0) {
      setIndex(Math.min(moments.length - 1, Math.floor(value * moments.length)))
    }
  })

  function select(i: number) {
    const track = frame.current
    const range = distance()
    if (reduced || !track || range <= 0) {
      setIndex(i)
      return
    }
    const top = window.scrollY + track.getBoundingClientRect().top
    window.scrollTo({ top: top + range * ((i + .5) / moments.length), behavior: 'smooth' })
  }

  return (
    <section ref={frame} id="day" className={c.day} aria-labelledby="day-title">
      <motion.div ref={stage} className={c.dayFrame} style={{ clipPath }}>
        <motion.div className={c.dayImage} data-time={part.en} style={reduced ? undefined : { scale }}>
          <LandingPhoto className={s.layer} src={part.src} alt={part.alt[locale]} sizes="100vw" />
          {index === 2 && autoplay && <AmbientFilm name="dusk" />}
        </motion.div>
        <div className={c.dayCopy}>
          <h2 lang="en" id="day-title">A Day at <em>The Helia</em></h2>
          <div className={c.hours} role="group" aria-label={locale === 'ko' ? '하루 일과' : 'Time of day'}>
            {moments.map((m, i) => (
              <button key={m.en} aria-pressed={i === index} onClick={() => select(i)}>{m[locale]}</button>
            ))}
            <motion.span className={c.needle} style={{ scaleX: reduced ? (index + 1) / moments.length : progress }} />
          </div>
          <div aria-live="polite"><p key={part.en}>{part.copy[locale]}</p></div>
        </div>
        <a className={c.next} href="#stories">Guest Stories <ArrowDown aria-hidden /></a>
      </motion.div>
    </section>
  )
}

// Short editorial summaries, linked to the original posts. These are not guest quotations.
const storySummaries: Record<number, Record<Locale, string>> = {
  1: { ko: 'VIP 객실에서 지낸 2주 동안 신생아실에서 아기를 만난 순간과 베이비 스파에서 목욕을 배운 이야기를 들려줍니다.', en: 'Two weeks in a VIP room, from visiting the nursery to learning how to bathe a newborn at the baby spa.' },
  2: { ko: '예정보다 일찍 아기를 만나 대기실에서 조리원 생활을 시작했습니다. 상담실 앞 신생아실을 오가며 수유한 이야기와 유축, 식사 사이에 시간을 내어 마사지를 받은 경험을 나눴습니다.', en: 'After an early delivery, Hayong’s family started in a waiting room. Their diary follows the walk to the nursery near reception, the rhythm of feeding and pumping, and finding time for a massage between meals.' },
  3: { ko: '산전 마사지를 받던 날, 몸 상태에 맞춰 강도를 조절한 과정과 산전·산후 프로그램을 고를 때 살펴본 점을 담았습니다.', en: 'A mother shares how her therapist adjusted the massage pressure and what she considered when choosing a care programme.' },
  4: { ko: '남편과 함께 VIP 객실에서 보낸 2주. 젤리캠으로 아기를 지켜본 시간부터 마사지로 하루의 피로를 푼 이야기까지 담았습니다.', en: 'Oneul looks back on a two-week stay with her partner, watching their baby on JellyCam and making time for a massage.' },
  5: { ko: '입실 첫날 받은 웰컴 키트부터 객실에서 유축하고 아기와 함께 지낸 시간까지, 직접 사용해 본 비품과 세탁 서비스를 소개합니다.', en: 'Danbi shares what she used during her stay, from the welcome kit and breast pump to the laundry service.' },
  6: { ko: '프레스티지에서 보낸 열세 밤. 처음 수유와 기저귀 갈기를 배운 날부터 식사 사이에 참여한 수업까지 차근차근 기록했습니다.', en: 'Thirteen nights in the Prestige suite, from the first feeding and changing lessons to classes between meals.' },
  7: { ko: '아기와 객실에서 함께 지낸 시간, 신생아실에서 수유 연락을 받았던 순간과 베이비 스파에서 배운 목욕 이야기를 담았습니다.', en: 'A VIP room diary about time together, feeding calls from the nursery and a hands-on bathing lesson.' },
  8: { ko: '원목 아기침대가 있는 VVIP 객실에서의 2주. 매일 갈아입었던 산모복과 신생아실 방문, 산후 마사지 경험을 소개합니다.', en: 'A two-week stay in a VVIP room, with a wooden crib, fresh gowns, nursery visits and postpartum massages.' },
}

function Stories({ locale }: HomeProps) {
  const ko = locale === 'ko'
  const section = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const manual = useRef(false)
  const { reduced } = useSiteMotion()
  const scrollYProgress = useSceneProgress(section, 'start end', 'end start')
  const x = useTransform(scrollYProgress, [0, 1], ['-38vw', '-8vw'])
  const y = useTransform(scrollYProgress, [.1, .44], ['9svh', '0svh'])

  // Let manual navigation take over without sending readers back to the start.
  useMotionValueEvent(scrollYProgress, 'change', value => {
    const row = rail.current
    if (!row || manual.current || reduced) return
    const width = row.clientWidth
    row.scrollLeft = value * width * .32
  })
  const takeControl = () => { manual.current = true }
  function move(step: number) {
    const row = rail.current
    if (!row) return
    takeControl()
    const width = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left
    const last = row.scrollWidth - row.clientWidth
    const current = row.scrollLeft / width
    let left = step > 0 ? (Math.floor(current + .01) + 1) * width : (Math.ceil(current - .01) - 1) * width
    if (step < 0 && row.scrollLeft <= 1) left = last
    if (step > 0 && row.scrollLeft >= last - 1) left = 0
    row.scrollTo({ left, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <section ref={section} className={c.stories} id="stories" aria-labelledby="stories-title">
      <h2 id="stories-title" className="sr-only">Guest Stories</h2>
      <motion.div className={c.marquee} lang="en" aria-hidden="true" style={reduced ? undefined : { x }}>
        {Array.from({ length: reduced ? 1 : 6 }, (_, i) => (
          <span key={i}>Guest <em>Stories</em><sup>{REVIEWS.length}</sup></span>
        ))}
      </motion.div>
      <motion.div ref={rail} className={c.rail} style={reduced ? undefined : { y }}
        onFocusCapture={takeControl} onPointerDown={takeControl}
        onWheel={e => { if (e.deltaX || e.shiftKey) takeControl() }}
        onPan={reduced ? undefined : (event, info) => {
          if (event instanceof PointerEvent && event.pointerType === 'mouse' && rail.current) {
            rail.current.scrollLeft -= info.delta.x
          }
        }}>
        {REVIEWS.map(review => (
          <article key={review.id} className={c.review}>
            <header><h3>{review.category[locale]}</h3><span>{review.date}</span></header>
            <p>{storySummaries[review.id]?.[locale] ?? review.content[locale]}</p>
            <footer>
              <Image src={review.thumbnail} width={46} height={46} alt="" draggable={false} />
              <span>{review.author[locale]}</span>
              <a target="_blank" rel="noopener noreferrer" href={review.link} draggable={false}>
                {ko ? '원문 읽기' : 'Read post'}<span className="sr-only"> · {review.author[locale]}</span>
                <ArrowUpRight aria-hidden />
              </a>
            </footer>
          </article>
        ))}
      </motion.div>
      <div className={c.storyNav}>
        <div className={s.storyControls}>
          <button onClick={() => move(-1)} aria-label={ko ? '이전 후기' : 'Previous story'}><ArrowLeft /></button>
          <button onClick={() => move(1)} aria-label={ko ? '다음 후기' : 'Next story'}><ArrowRight /></button>
        </div>
        <TextLink href={`/${locale}/stories/guest-reviews`}>{ko ? '후기 전체 보기' : 'All stories'}</TextLink>
      </div>
    </section>
  )
}

function Visit({ locale }: HomeProps) {
  const ko = locale === 'ko'
  const { contact, copy } = useContent()
  const { weekday, weekend } = FOOTER_CONTENT[locale].consultation
  const frame = useRef<HTMLElement>(null)
  const { reduced, clipPath, progress: scrollYProgress } = useLandingReveals(frame, 19, 14)
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])
  const y = useTransform(scrollYProgress, [0, 1], ['9vh', '0vh'])
  return (
    <motion.section ref={frame} className={s.visit} id="visit" aria-label={ko ? '방문 안내' : 'Visit us'}
      style={{ clipPath }}>
      <motion.div className={s.scenePhoto} style={reduced ? undefined : { scale }}>
        <Photo src="/img/main/homepage_1.jpg" sizes="100vw" />
      </motion.div>
      <motion.div className={c.visitCopy} style={reduced ? undefined : { y }}>
        <h2 lang="en">Plan <em>Your Visit</em></h2>
        <address>
          {copy.address}
          <span>{copy.building}</span>
        </address>
        <dl className={s.visitHours}>
          {[{ ...weekday, hours: contact.weekday, note: copy.weekdayNote }, { ...weekend, hours: contact.weekend, note: copy.weekendNote }].map(block => (
            <div key={block.title}>
              <dt>{block.title}</dt>
              <dd>{block.hours}</dd>
              <dd>{block.note}</dd>
            </div>
          ))}
        </dl>
        <div className={s.links}>
          <Link href={`/${locale}/reservation`}>{ko ? '방문 상담' : 'Book a visit'}</Link>
          <Link href={`/${locale}/the-helia/location`}>{ko ? '오시는 길' : 'Directions'}</Link>
        </div>
      </motion.div>
    </motion.section>
  )
}

export default function HomePageContent({ locale }: HomeProps) {
  return (
    <>
      <HomeNotice locale={locale} />
      <div className={s.home} id="top">
        <SmoothScroll />
        <CinematicHero locale={locale} />
        <Philosophy locale={locale} />
        <Rooms locale={locale} />
        <Care locale={locale} />
        <HeliaTable locale={locale} />
        <Day locale={locale} />
        <Stories locale={locale} />
        <Visit locale={locale} />
      </div>
    </>
  )
}
