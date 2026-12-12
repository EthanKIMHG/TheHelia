'use client'

import { AnimatePresence, motion, useTransform, wrap } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import type { Locale } from '@/components/header/types'
import { useLandingReveals } from './useLandingReveals'
import s from './HeliaTable.module.css'

const courses = [
  { ko: '한식', en: 'Korean' },
  { ko: '특식', en: 'Specials' },
  { ko: '간식', en: 'Snacks' },
]
const dishes = [
  { course: 0, src: '/img/retreat/table/wraps.webp', ko: '쌈 채소와 수육, 나물 반찬', en: 'Sliced pork, fresh greens and seasoned vegetables' },
  { course: 0, src: '/img/retreat/table/rolls.webp', ko: '새우구이와 채소 달걀말이', en: 'Grilled prawns and vegetable egg rolls' },
  { course: 1, src: '/img/retreat/table/special.webp', ko: '구운 채소와 샐러드를 곁들인 양식 한 접시', en: 'A plated special with grilled vegetables and salad' },
  { course: 1, src: '/img/retreat/table/cutlet.webp', ko: '바삭한 커틀릿과 토마토 카프레제', en: 'Crisp cutlet with tomato caprese' },
  { course: 2, src: '/img/retreat/table/berries.webp', ko: '블루베리를 올린 요거트', en: 'Yogurt topped with blueberries' },
  { course: 2, src: '/img/retreat/table/fruit.webp', ko: '딸기를 곁들인 과일 디저트', en: 'Fruit dessert with strawberries' },
]

export function HeliaTable({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const section = useRef<HTMLElement>(null)
  const { reduced, progress, clipPath } = useLandingReveals(section, 8, 7)
  const y = useTransform(progress, [0, 1], ['10%', '0%'])
  const rotate = useTransform(progress, [0, 1], [-6, 0])
  const [index, setIndex] = useState(0)
  const current = dishes[index]
  const step = (delta: number) => setIndex(i => wrap(0, dishes.length, i + delta))

  return (
    <motion.section ref={section} style={{ clipPath }} id="dining" className={s.table} aria-labelledby="table-title">
      <div className={s.content}>
        <motion.h2 lang="en" id="table-title" style={reduced ? undefined : { y }}>
          At Our <em>Table</em>
        </motion.h2>
        <h3>{ko ? '하루 세 끼, 세 번의 간식' : 'Three meals and three snacks a day'}</h3>
        <p>{ko ? '셰프와 영양사가 함께 식단을 짭니다. 제철 반찬을 곁들인 한식부터 색다른 특식까지, 식사 사이에는 과일과 요거트 같은 간식도 준비합니다.' :
          'Our chef and dietitian plan each day’s menu, from Korean meals with seasonal sides to special plates. Between meals, enjoy snacks such as fresh fruit and yogurt.'}</p>
        <div className={s.tabs} role="group" aria-label={ko ? '식단 종류' : 'Menu categories'}>
          {courses.map((course, i) => (
            <button key={course.en} aria-pressed={current.course === i}
              onClick={() => setIndex(dishes.findIndex(d => d.course === i))}>{course[locale]}</button>
          ))}
        </div>
      </div>
      <motion.figure className={s.gallery} style={reduced ? undefined : { rotate }}>
        <motion.div className={s.tray} onPanEnd={(_, { offset: { x, y } }) => {
          if (Math.abs(x) > Math.max(40, Math.abs(y))) step(x > 0 ? -1 : 1)
        }}>
          <AnimatePresence initial={false}>
            <motion.div key={current.src} initial={{ opacity: 0, scale: reduced ? 1 : 1.06 }}
              animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : .54, ease: 'easeOut' }}>
              <Image src={current.src} alt={current[locale]} fill sizes="(max-width: 800px) 88vw, 47vw" quality={90} draggable={false} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <figcaption>
          <button aria-label={ko ? '이전 식단' : 'Previous dish'} onClick={() => step(-1)}><ArrowLeft /></button>
          <span aria-live="polite" aria-atomic="true">
            <i>0{index + 1} / 0{dishes.length}</i> {current[locale]}
          </span>
          <button aria-label={ko ? '다음 식단' : 'Next dish'} onClick={() => step(1)}><ArrowRight /></button>
        </figcaption>
      </motion.figure>
      <div className={s.note}>
        <span>{ko ? '실제 제공한 식단으로, 메뉴는 날마다 달라집니다.' : 'Photos of past meals. The menu changes daily.'}</span>
        <a href="https://www.the-helia.com/21" target="_blank" rel="noopener noreferrer">
          {ko ? '식단 사진 더 보기' : 'More from our kitchen'} <ArrowUpRight aria-hidden />
        </a>
      </div>
    </motion.section>
  )
}
