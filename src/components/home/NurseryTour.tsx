import { useSiteMotion } from '@/components/common/SiteMotion'
import type { Locale } from '@/components/header/types'
import { AnimatePresence, motion, wrap } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import Image from 'next/image'
import s from './Journey.module.css'

const stops = [
  {
    title: { ko: '통창 너머로 만나는 아기', en: 'A window into the nursery' },
    body: {
      ko: '아기가 보고 싶을 때 복도를 따라 걸어보세요. 넓게 이어진 통창으로 아기가 잠든 모습과 간호 선생님의 손길을 가까이에서 볼 수 있어요.',
      en: 'Take a quiet walk down the hall. Wide windows let you see your baby sleeping and watch our nurses at work.',
    },
    src: '/img/retreat/infant/watch.webp', focus: '75% center',
    alt: { ko: '통창 앞에서 신생아실을 바라보는 엄마', en: 'A mother looking through the nursery window' },
  },
  {
    title: { ko: 'A동과 B동, 두 곳의 신생아실', en: 'Two separate nursery wings' },
    body: {
      ko: '신생아실을 A동과 B동으로 나누어 운영합니다. 입실 전에는 독립된 관찰실 세 곳에서 아기의 상태를 먼저 살핍니다.',
      en: 'The nursery operates in two separate wings, A and B. On arrival, each baby is checked in one of three private observation rooms.',
    },
    src: '/img/retreat/infant/infant4.webp', focus: '58% center',
    alt: { ko: '신생아실과 관찰실로 이어지는 복도', en: 'The corridor leading to the nursery and observation rooms' },
  },
  {
    title: { ko: '24시간 돌봄과 젤리캠', en: '24-hour care and JellyCam' },
    body: {
      ko: '간호 인력이 밤낮으로 아기 곁을 지킵니다. 객실에서 쉬는 동안에도, 멀리서도 젤리캠으로 아기를 볼 수 있어요.',
      en: 'Our nursing team stays with your baby day and night. JellyCam lets you check in from your room or further afield, around the clock.',
    },
    src: '/img/retreat/infant/nursing.webp', focus: '47% center',
    alt: { ko: '아기 침대 옆에서 잠든 신생아를 살피는 간호 선생님', en: 'A nurse checking on a sleeping newborn' },
  },
]

type TourProps = { locale: Locale; index: number; select: (index: number) => void }

export function NurseryPhoto({ index, locale, select }: TourProps) {
  const { reduced, duration } = useSiteMotion()
  const stop = stops[index]
  return (
    <motion.div className={s.tourPhoto} onPanEnd={(_, { offset: { x, y } }) => {
      if (Math.abs(x) > Math.max(45, Math.abs(y))) select(wrap(0, stops.length, index + (x > 0 ? -1 : 1)))
    }}>
      <AnimatePresence initial={false}>
        <motion.div key={stop.src} initial={{ opacity: 0, scale: reduced ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: duration(.56), ease: 'easeOut' }}>
          <Image src={stop.src} alt={stop.alt[locale]} fill unoptimized
            style={{ objectPosition: stop.focus }} draggable={false} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export function NurseryChapters({ locale, index, select }: TourProps) {
  return (
    <div className={s.chapters} role="group" aria-label={locale === 'ko' ? '신생아실 둘러보기' : 'Nursery tour'}>
      {stops.map((stop, i) => (
        <div key={stop.src}>
          <button aria-expanded={index === i} aria-controls={'nursery-stop-' + i}
            aria-disabled={index === i} onClick={() => select(i)}>
            <i>0{i + 1}</i>{stop.title[locale]}
            {index === i ? <Minus aria-hidden /> : <Plus aria-hidden />}
          </button>
          <p id={'nursery-stop-' + i} hidden={index !== i}>{stop.body[locale]}</p>
        </div>
      ))}
    </div>
  )
}
