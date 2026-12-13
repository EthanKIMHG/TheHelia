import type { Locale } from '@/components/header/types'
import Image from 'next/image'
import s from './Nursery.module.css'

export function NewbornProcess({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const steps = ko ? [
    ['입소 직후, 독립된 관찰실에서', '세 곳의 관찰실 중 한 곳에서 간호 인력이 아기의 몸 상태를 확인합니다.'],
    ['증상 관찰과 검사', '열이나 기침, 재채기 등 호흡기 증상을 살피고 로타바이러스 검사를 진행합니다.'],
    ['4시간 동안 개별 관찰', '아기가 신생아실에 들어가기 전, 관찰실에서 컨디션 변화를 지켜봅니다.'],
    ['신생아실 입실', '건강 상태와 검사 결과를 확인한 뒤 아기가 지낼 신생아실로 이동합니다.'],
  ] : [
    ['A private space on arrival', 'Our nurses check your baby in one of three separate observation rooms.'],
    ['Health checks', 'The team watches for fever, coughing and sneezing and performs a rotavirus test.'],
    ['Four hours of observation', 'Nurses monitor your baby individually before nursery admission.'],
    ['Joining the nursery', 'After reviewing your baby’s health and test results, the team takes your baby to the nursery.'],
  ]
  return (
    <section className={s.arrival}>
      <div>
        <span className="eyebrow">Arrival</span>
        <h2 className={s.heading}>{ko ? '신생아실에 들어가기까지' : 'Your baby’s arrival'}</h2>
        <figure><Image src="/img/retreat/infant/infant3.webp" alt={ko ? '더헬리아 사전 관찰실 내부' : 'A private observation room at The Helia'} fill unoptimized /></figure>
      </div>
      <ol>{steps.map(([title, body], i) => (
        <li key={title}><i aria-hidden>0{i + 1}</i><h3>{title}</h3><p>{body}</p></li>
      ))}</ol>
    </section>
  )
}
