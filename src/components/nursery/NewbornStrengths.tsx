import Image from 'next/image'
import type { Locale } from '@/components/header/types'
import s from './Nursery.module.css'

export function NewbornStrengths({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  return (
    <section>
      <div className={s.sectionTitle}>
        <span className="eyebrow">Daily care</span>
        <h2 className={s.heading}>{ko ? '신생아실의 하루' : 'Life in the nursery'}</h2>
      </div>
      <article className={s.care}>
        <figure><Image src="/img/retreat/infant/nursing.webp" alt={ko ? '잠든 아기를 살피는 간호 선생님' : 'A nurse looking after a sleeping newborn'} fill unoptimized /></figure>
        <div>
          <h3>{ko ? '24시간 돌봄과 주 2회 소아과 회진' : 'Day and night care, twice-weekly rounds'}</h3>
          <p>{ko ? '전담 간호 인력이 낮에도 밤에도 아기 곁을 지킵니다. 일주일에 두 번, 소아과 전문의가 신생아실을 찾아 아기들의 건강 상태를 살핍니다.' :
            'Our dedicated nursing team cares for your baby around the clock. A pediatrician visits the nursery twice a week to check each newborn’s health.'}</p>
        </div>
      </article>
      <article className={s.care}>
        <figure><Image src="/img/infantroom.webp" alt={ko ? '아기마다 나누어 마련한 신생아실 내부 공간' : 'Individual care spaces inside the nursery'} fill sizes="(max-width:760px) 88vw, 43vw" /></figure>
        <div>
          <h3>{ko ? '아기마다 따로 쓰는 자리와 용품' : 'A space and supplies for each baby'}</h3>
          <p>{ko ? '아기 침대 사이는 100cm 이상 띄우고, 기저귀 갈이대와 처치대도 아기마다 따로 마련합니다. 젖병과 매일 아침 목욕할 때 쓰는 욕조까지 개별로 사용합니다.' :
            'Bassinets are set at least 100 cm apart. Each baby has a dedicated changing and care station, feeding bottles and a separate tub for morning baths.'}</p>
        </div>
      </article>
    </section>
  )
}
