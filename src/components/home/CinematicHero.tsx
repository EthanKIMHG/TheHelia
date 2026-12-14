'use client'

import { useContent } from '@/context/content'
import { useSceneProgress } from './useLandingReveals'
import { useSiteMotion } from '@/components/common/SiteMotion'
import { AnimatePresence, motion, useInView, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

import type { Locale } from '@/components/header/types'
import { AmbientFilm, portraitMedia, useAutoplay } from './AmbientFilm'
import { BrandFilm } from './BrandFilm'
import s from './Retreat.module.css'

const scenes = [
  { name: 'lobby', ko: '더헬리아 로비', en: 'The Helia lobby' },
  { name: 'suite', ko: '프레스티지 거실', en: 'Prestige lounge' },
  { name: 'entrance', ko: '더헬리아 입구', en: 'The Helia entrance' },
  { name: 'corridor', ko: '객실 복도와 유리 난간이 있는 계단', en: 'Suite corridor and glass balustrade', still: true },
  { name: 'atrium', ko: '베이비 스파 앞에서 바라본 공용 공간', en: 'The atrium by the baby spa', still: true },
]

export function CinematicHero({ locale }: { locale: Locale }): React.JSX.Element {
  const { copy } = useContent()
  const [index, setIndex] = useState(0)
  const [preference, setPreference] = useState<boolean | null>(null)
  const autoplay = useAutoplay()
  const { reduced, duration } = useSiteMotion()
  const playing = !reduced && (preference ?? autoplay)
  const blocked = useCallback(() => setPreference(false), [])
  const ko = locale === 'ko'
  const move = (step: number) => setIndex(i => (i + scenes.length + step) % scenes.length)
  // An outgoing film can finish during a manual crossfade.
  const advance = () => setIndex(i => i === index ? (i + 1) % scenes.length : i)
  const scene = scenes[index]
  const root = useRef<HTMLDivElement>(null)
  const visible = useInView(root, { amount: .15 })
  const scrollYProgress = useSceneProgress(root, 'start start', 'end start')
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.09])
  const opacity = useTransform(scrollYProgress, [.06, .58], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, .65], ['0%', '14%'])

  return (
    <div ref={root} className={s.lobby}>
      <motion.section className={s.hero} aria-label={ko ? '공간 둘러보기' : 'Tour The Helia'}
        onPanEnd={(_, { offset: { x, y } }) => {
          if (Math.abs(x) > Math.max(55, Math.abs(y))) move(x < 0 ? 1 : -1)
        }}
        onKeyDown={e => {
          if (e.target instanceof Element && e.target.closest('dialog')) return
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}>
        <motion.div className={s.reel} style={reduced ? undefined : { scale }}>
          <AnimatePresence initial={false}>
            <motion.div className={s.frame} key={scene.name}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: duration(.95) }}>
              <picture>
                <source media={portraitMedia} srcSet={`/film/${scene.name}-portrait.webp`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/film/${scene.name}.webp`} alt={scene[locale]} draggable={false} fetchPriority="high"
                  style={{ objectPosition: scene.name === 'corridor' ? '4% center' : undefined }}
                  className={scene.still && !reduced ? s.still : undefined}
                  data-playing={playing && visible} onAnimationEnd={scene.still ? advance : undefined} />
              </picture>
              {!scene.still && !reduced && <AmbientFilm name={scene.name} play={playing} onEnd={advance} onBlocked={blocked} />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <motion.div className={s.heading} style={reduced ? undefined : { opacity, y: titleY }}>
          <h1 lang="en"><span>A Quiet</span> <em>Beginning</em></h1>
          <p>{copy.hero}</p>
        </motion.div>
        <div className={s.controls}>
          <span aria-live={playing ? 'off' : 'polite'}>0{index + 1} <i /> {String(scenes.length).padStart(2, '0')}<span className="sr-only">{scene[locale]}</span></span>
          <button onClick={() => move(-1)} aria-label={ko ? '이전 공간' : 'Previous space'}><ArrowLeft /></button>
          <button onClick={() => move(1)} aria-label={ko ? '다음 공간' : 'Next space'}><ArrowRight /></button>
          {!reduced && <button className={s.pause} onClick={() => setPreference(!playing)}
            aria-label={playing ? (ko ? '배경 영상 일시 정지' : 'Pause background video') : (ko ? '배경 영상 재생' : 'Play background video')}>
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>}
        </div>
        <a href="#philosophy" className={s.down} aria-label={ko ? '더헬리아 소개로 이동' : 'Our philosophy'}>Scroll</a>
        <BrandFilm locale={locale} />
      </motion.section>
    </div>
  )
}
