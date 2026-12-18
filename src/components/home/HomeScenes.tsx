import { HeliaLogo } from '@/components/common/HeliaLogo'
import { useSceneProgress } from './useLandingReveals'
import { useSiteMotion } from '@/components/common/SiteMotion'
import { easeIn, motion, useMotionValue, useMotionValueEvent, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { useRef, type PointerEvent } from 'react'
import type { Locale } from '@/components/header/types'
import s from './HomeScenes.module.css'

type Progress = { progress: MotionValue<number> }

function Word({ progress, at, text }: Progress & { at: number; text: string }) {
  const opacity = useTransform(progress, [at, at + .32], [.24, 1])
  return <motion.span style={{ opacity }}>{text}</motion.span>
}

const message = {
  ko: ['엄마가 편히 쉬고,', '아기와 천천히 가까워지는', '두 사람만의 시간.'],
  en: ['Time to rest,', 'to hold your baby', 'and grow closer.'],
}

export function Philosophy({ locale }: { locale: Locale }) {
  const title = useRef<HTMLHeadingElement>(null)
  const photo = useRef<HTMLDivElement>(null)
  const { reduced, duration } = useSiteMotion()
  const reading = useSceneProgress(title, 'start 86%', 'end 42%')
  const opening = useSceneProgress(photo, 'start end', 'start start')
  const clipPath = useTransform(opening, [0, .95], ['inset(0 21% round 15vw)', 'inset(0 0% round 0vw)'])
  const scale = useTransform(opening, [0, 1], [1.16, 1])
  const ko = locale === 'ko'
  const lines = message[locale]
  const words = lines.join(' ').split(' ')
  let index = 0

  return (
    <section className={s.intro} id="philosophy" aria-labelledby="intro-title">
      <div className={s.page}>
        <motion.div className={s.kicker} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: duration(.8) }}>
          <HeliaLogo variant="symbol" className={s.signature} />
          Our Philosophy
        </motion.div>
        <h2 ref={title} id="intro-title" aria-label={lines.join(' ')}>
          {lines.map(line => (
            <span className={s.line} key={line} aria-hidden="true">
              {line.split(' ').map((word, i) => (
                <span key={i}>{i > 0 && ' '}{reduced ? word :
                  <Word text={word} progress={reading} at={.68 * index++ / (words.length - 1)} />}</span>
              ))}
            </span>
          ))}
        </h2>
        <div className={s.description}>
          <p>{ko ? '더헬리아는 엄마가 출산 후 충분히 쉬고 아기를 돌보는 일에 익숙해지도록 곁에서 돕습니다.' :
            'At The Helia, we care for you and your newborn as you rest, recover and settle into a new rhythm together.'}</p>
          <Link href={`/${locale}/the-helia/about`}>{ko ? '더헬리아 소개' : 'About The Helia'} <ArrowUpRight aria-hidden /></Link>
        </div>
      </div>
      <motion.div className={s.portrait} ref={photo} style={reduced ? undefined : { clipPath }}>
        <motion.div style={reduced ? undefined : { scale }}>
          <Image src="/img/retreat/mother.webp" alt={ko ? '아기를 품에 안은 엄마' : 'A mother cradling her baby'}
            fill sizes="100vw" quality={90} />
        </motion.div>
      </motion.div>
    </section>
  )
}

type Room = { name: string; area: number; src: string; tileSrc?: string; ko: string; en: string }

export function RoomTile({ room, locale }: { room: Room; locale: Locale }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { reduced } = useSiteMotion()
  const scrollYProgress = useSceneProgress(ref, 'start end', 'end start')
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const clipPath = useTransform(scrollYProgress, [0, .32], ['inset(0 7% 24% round 6vw)', 'inset(0 0% 0% round 0vw)'])
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const cursorX = useSpring(px, { stiffness: 420, damping: 36 })
  const cursorY = useSpring(py, { stiffness: 420, damping: 36 })
  const picture = useRef<HTMLSpanElement>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const align = () => {
    if (!pointer.current || !picture.current) return
    const box = picture.current.getBoundingClientRect()
    px.set(Math.min(box.width - 85, Math.max(85, pointer.current.x - box.left)))
    py.set(Math.min(box.height - 32, Math.max(32, pointer.current.y - box.top)))
  }
  useMotionValueEvent(scrollYProgress, 'change', align)

  const follow = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const entering = !pointer.current
    pointer.current = { x: event.clientX, y: event.clientY }
    align()
    if (entering) {
      cursorX.jump(px.get())
      cursorY.jump(py.get())
    }
  }

  return (
    <Link ref={ref} className={s.tile} href={`/${locale}/room-suites/${room.name.toLowerCase()}`}
      aria-label={`${room.name} · ${room.area} m² · ${locale === 'ko' ? '객실 둘러보기' : 'Explore the room'}`}>
      <motion.span ref={picture} className={s.window} style={reduced ? undefined : { clipPath }} onPointerMove={follow} onPointerEnter={follow}
        onPointerLeave={() => { pointer.current = null }}>
        <motion.span className={s.image} style={reduced ? undefined : { y }}>
          <Image src={room.tileSrc ?? room.src} alt="" fill
            sizes={room.tileSrc ? '(max-width: 760px) 88vw, 115vw' : '(max-width: 760px) 100vw, 47vw'}
            quality={88} />
        </motion.span>
        {!reduced && <motion.span aria-hidden="true" className={s.follow} style={{ x: cursorX, y: cursorY }}>
          {locale === 'ko' ? '객실 둘러보기' : 'Explore room'} <ArrowUpRight />
        </motion.span>}
      </motion.span>
      <span className={s.caption}><strong>{room.name}</strong><span>{room.area} m²</span><ArrowUpRight aria-hidden /></span>
      <span className={s.notes}>{room[locale]}</span>
    </Link>
  )
}

// Start partway through the first set. The next pictures travel out past the title.
const details = [
  { src: 'infant/infant1', shape: 'wide', x: -58, y: -34, tilt: -5, delay: -.22 },
  { src: 'spa/care-bed', shape: 'arch', x: 56, y: 33, tilt: 4, delay: -.17 },
  { src: 'hand', shape: 'oval', x: 16, y: -66, tilt: 6, delay: -.12 },
  { src: 'room/prestige_stoke_babychair1', shape: 'arch', x: -56, y: 39, tilt: -4, delay: -.08 },
  { src: 'spa/prenatal-room-therapy', shape: 'wide', x: 59, y: -32, tilt: 5, delay: -.04 },
  { src: 'table/selected/special', shape: 'round', x: 9, y: 64, tilt: -6, delay: 0 },
  { src: 'infant/watch', shape: 'arch', focus: '75% center', x: -58, y: -18, tilt: 4, delay: .06 },
  { src: 'babyspa/spa-front', shape: 'wide', x: 60, y: 21, tilt: -4, delay: .11 },
  { src: 'room/amenity/ameniti_moltonbrown2', shape: 'round', x: -15, y: -65, tilt: -5, delay: .16 },
  { src: 'spa/bath-lesson', shape: 'wide', x: -58, y: 40, tilt: -5, delay: .21 },
  { src: 'spa/head-basin', shape: 'arch', x: 57, y: -36, tilt: 5, delay: .26 },
  { src: 'classes/casting', shape: 'oval', x: 19, y: 66, tilt: 4, delay: .31 },
  { src: 'infant/nursing', shape: 'wide', x: -60, y: -31, tilt: -4, delay: .37 },
  { src: 'spa/linens', shape: 'arch', x: 58, y: 35, tilt: 5, delay: .42 },
  { src: 'oil', shape: 'oval', x: 10, y: -66, tilt: 6, delay: .47 },
  { src: 'newborn', shape: 'round', x: -56, y: 30, tilt: -3, delay: .52 },
  { src: 'mother', shape: 'arch', x: 57, y: -32, tilt: 4, delay: .57 },
  { src: 'classes/pilates', shape: 'wide', x: -15, y: 65, tilt: -4, delay: .61 },
] as const

function PassingPhoto({ progress, item }: Progress & { item: typeof details[number] }) {
  const { x, y, tilt, delay, src, shape } = item
  const range = [delay, delay + .38]
  // Let each frame linger before accelerating off the edge of the screen.
  const distance = useTransform(progress, range, [.39, 1], { ease: easeIn })
  const left = useTransform(distance, fraction => x * fraction + 'vw')
  const top = useTransform(distance, fraction => y * fraction + 'svh')
  const scale = useTransform(progress, range, [.46, 1.42])
  const rotate = useTransform(progress, range, [-tilt * .5, tilt])
  const opacity = useTransform(progress, [delay, delay + .055, delay + .29, delay + .38], [0, 1, 1, 0])
  return (
    <motion.div className={s.passing} data-shape={shape} style={{ x: left, y: top, scale, rotate, opacity }}>
      <Image src={'/img/retreat/' + src + '.webp'} alt="" fill
        style={'focus' in item ? { objectPosition: item.focus } : undefined}
        sizes={shape === 'wide' ? '26vw' : '18vw'} />
    </motion.div>
  )
}

export function CareOverture() {
  const track = useRef<HTMLDivElement>(null)
  const { reduced } = useSiteMotion()
  const scrollYProgress = useSceneProgress(track, 'start start', 'end end')
  const scale = useTransform(scrollYProgress, [.68, .88, 1], [.86, 1.24, 1.55])
  const headingScale = useTransform(scrollYProgress, [0, .5, 1], [.85, 1, .75])
  const headingY = useTransform(scrollYProgress, [.86, 1], ['0svh', '-6svh'])
  const opacity = useTransform(scrollYProgress, [.68, .84, .92, 1], [0, .15, .15, 0])

  return (
    <div ref={track} className={s.track}>
      <div className={s.stage}>
        {!reduced && <div aria-hidden="true" className={s.flight}>
          <motion.div className={s.seal} style={{ scale, opacity }}>
            <Image src="/img/logo/page_logo_white.png" alt="" fill sizes="50vw" />
          </motion.div>
          {details.map(item => <PassingPhoto key={item.src} progress={scrollYProgress} item={item} />)}
        </div>}
        <motion.h2 id="care-title" lang="en" style={reduced ? undefined : { scale: headingScale, y: headingY }}>
          Mother <em>&amp; Baby</em>
        </motion.h2>
      </div>
    </div>
  )
}
