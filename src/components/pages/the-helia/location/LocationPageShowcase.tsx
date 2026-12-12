'use client'

import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Locale } from '@/components/header/types'
import s from '../Helia.module.css'

const BOOKING_URL = 'https://booking.naver.com/booking/6/bizes/1021790'
const SITE_URL = 'https://thehelia.co.kr'
const MAP_APP_FALLBACK_DELAY = 1200
const HELIA_DESTINATION = {
  name: '더헬리아 산후조리원',
  lat: '37.275258840774896',
  lng: '126.95109607716499',
} as const

type MapProviderId = 'naver' | 'kakao' | 'apple'

const MAP_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3174.8384058135257!2d126.95109607716499!3d37.275258840774896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x277bcbed795ddd7%3A0xad9cdb91d0fde45f!2z642U7Zes66as7JWEIOyCsO2bhOyhsOumrOybkA!5e0!3m2!1sko!2sus!4v1760246577990!5m2!1sko!2sus'
const ADDRESS = '경기도 수원시 권선구 금곡로197번길 18-39'
const ADDRESS_EN = '18-39 Geumgok-ro 197beon-gil, Gwonseon-gu, Suwon'

export function LocationHeader({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'manual'>('idle')
  const address = ko ? ADDRESS : ADDRESS_EN
  useEffect(() => {
    if (copyState !== 'done') return
    const timer = window.setTimeout(() => setCopyState('idle'), 2500)
    return () => window.clearTimeout(timer)
  }, [copyState])

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setCopyState('done')
    } catch {
      setCopyState('manual')
    }
  }
  const providers = [
    { id: 'naver', name: ko ? '네이버 지도' : 'Naver Map', href: buildNaverFallbackUrl() },
    { id: 'kakao', name: ko ? '카카오맵' : 'KakaoMap', href: buildKakaoFallbackUrl() },
    { id: 'apple', name: ko ? '애플 지도' : 'Apple Maps', href: buildAppleMapsUrl() },
  ] as const

  return (
    <header className={s.location}>
      <div className={s.destination}>
        <span className={s.label}>The Helia · Suwon</span>
        <h1 lang="en">Getting <em>Here</em></h1>
        <h2>{ko ? '오시는 길' : 'MS Medical Square'}</h2>
        <address>
          {address}<br />
          {ko ? 'MS메디컬스퀘어 5·6층' : 'Floors 5 & 6, Gyeonggi-do, Korea'}
        </address>
        <button className={s.copy} type="button" onClick={copyAddress} aria-live="polite">
          {copyState === 'done' ? <><Check />{ko ? '주소 복사 완료' : 'Address copied'}</> :
            <><Copy />{ko ? '주소 복사' : 'Copy address'}</>}
        </button>
        {copyState === 'manual' && <input readOnly value={address} aria-label={ko ? '복사할 주소' : 'Address to copy'}
          autoFocus onFocus={event => event.currentTarget.select()} />}
        <nav aria-label={ko ? '지도 앱으로 길찾기' : 'Get directions'}>
          {providers.map(({id, name, href}) => (
            <a key={id} href={href} className={s.link} target="_blank" rel="noopener noreferrer"
              onClick={event => {
                if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
                  event.preventDefault()
                  openMapRoute(id)
                }
              }}>
              {name}<ArrowUpRight />
            </a>
          ))}
        </nav>
      </div>
      <iframe title={ko ? '더헬리아 위치 지도' : 'Map of The Helia'} src={ko ? MAP_URL : MAP_URL.replace(/!1sko/g, '!1sen')}
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </header>
  )
}

export function LocationPageShowcase({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const steps = [
    {
      title: ko ? '자동차와 주차' : 'Driving & parking',
      text: ko ? 'MS메디컬스퀘어 지하주차장에 주차한 뒤 엘리베이터로 5층까지 올라오세요. 방문 고객에게는 주차권을 드립니다.' :
        'Park underground at MS Medical Square and take the lift to the fifth floor. Parking validation is available for visitors.',
    },
    {
      title: ko ? '대중교통' : 'By bus',
      text: ko ? '13-1, 64-2, 200번 버스를 타고 금곡동 주민센터 정류장에서 내리면 걸어서 약 5분 거리입니다.' :
        'Take bus 13-1, 64-2 or 200 to Geumgok-dong Community Center. The building is about a five-minute walk from the stop.',
    },
    {
      title: ko ? '건물에 도착하면' : 'When you arrive',
      text: ko ? '5층 안내 데스크에서 먼저 접수해 주세요. 담당자가 6층 상담실로 안내해 드립니다.' :
        'Please check in at reception on the fifth floor. We will accompany you to the consultation room on the sixth floor.',
    },
  ]

  return (
    <>
      <section className={s.visits} aria-label={ko ? '방문 상담' : 'Visits'}>
        <div>
          <h2>{ko ? '방문 상담' : 'Visits by appointment'}</h2>
          <p>{ko ? '매일 10:00–19:00 · 사전 예약제' : 'Every day, 10:00–19:00'}</p>
        </div>
        <a href="tel:01050773962" className={s.tel}>010-5077-3962</a>
        <a href={BOOKING_URL} className={s.book} target="_blank" rel="noopener noreferrer">
          {ko ? '네이버로 방문 예약' : 'Book on Naver'}<ArrowUpRight />
        </a>
      </section>
      <section className={s.arrival}>
        <figure>
          <div className={s.photo}>
            <Image src="/img/location2.png" alt={ko ? 'MS메디컬스퀘어 외관' : 'Exterior of MS Medical Square'} fill sizes="(max-width: 850px) 88vw, 40vw" />
          </div>
          <figcaption>MS Medical Square <span>5F · 6F</span></figcaption>
        </figure>
        <div>
          <span className={s.label}>Arrival guide</span>
          <h2>{ko ? <>먼저 5층 안내 데스크로<br />와 주세요</> : <>Meet us on<br />the fifth floor</>}</h2>
          <ol>{steps.map(({title, text}, i) => (
            <li key={title}>
              <span aria-hidden>0{i+1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}</ol>
          <p className={s.note}>{ko ? '카카오톡 문의는 ID 검색에서 THEHELIA를 찾아주세요.' :
            'For KakaoTalk enquiries, search for the ID THEHELIA.'}</p>
        </div>
      </section>
    </>
  )
}

function openMapRoute(providerId: MapProviderId): void {
  if (typeof window === 'undefined') return

  const routeTarget = getMapRouteTarget(providerId)

  if (!routeTarget.usesFallbackTimer) {
    window.location.href = routeTarget.url
    return
  }

  const openedAt = Date.now()

  window.location.href = routeTarget.url
  window.setTimeout(() => {
    const elapsed = Date.now() - openedAt

    if (document.visibilityState === 'visible' && elapsed < MAP_APP_FALLBACK_DELAY + 800) {
      window.location.href = routeTarget.fallbackUrl
    }
  }, MAP_APP_FALLBACK_DELAY)
}

function getMapRouteTarget(providerId: MapProviderId): {
  url: string
  fallbackUrl: string
  usesFallbackTimer: boolean
} {
  const isAndroid = typeof window !== 'undefined' && /Android/i.test(window.navigator.userAgent)

  if (providerId === 'apple') {
    const appleMapsUrl = buildAppleMapsUrl()

    return {
      url: appleMapsUrl,
      fallbackUrl: appleMapsUrl,
      usesFallbackTimer: false,
    }
  }

  if (providerId === 'kakao') {
    const fallbackUrl = buildKakaoFallbackUrl()

    return {
      url: isAndroid ? buildKakaoIntentUrl(fallbackUrl) : buildKakaoAppUrl(),
      fallbackUrl,
      usesFallbackTimer: true,
    }
  }

  const fallbackUrl = buildNaverFallbackUrl()

  return {
    url: isAndroid ? buildNaverIntentUrl(fallbackUrl) : buildNaverAppUrl(),
    fallbackUrl,
    usesFallbackTimer: true,
  }
}

function buildNaverRouteQuery(): string {
  return new URLSearchParams({
    dlat: HELIA_DESTINATION.lat,
    dlng: HELIA_DESTINATION.lng,
    dname: HELIA_DESTINATION.name,
    appname: SITE_URL,
  }).toString()
}

function buildNaverAppUrl(): string {
  return `nmap://route/car?${buildNaverRouteQuery()}`
}

function buildNaverIntentUrl(fallbackUrl: string): string {
  const routeQuery = buildNaverRouteQuery()
  const encodedFallbackUrl = encodeURIComponent(fallbackUrl)

  return [
    `intent://route/car?${routeQuery}#Intent`,
    'scheme=nmap',
    'action=android.intent.action.VIEW',
    'category=android.intent.category.BROWSABLE',
    'package=com.nhn.android.nmap',
    `S.browser_fallback_url=${encodedFallbackUrl}`,
    'end',
  ].join(';')
}

function buildNaverFallbackUrl(): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(HELIA_DESTINATION.name)}`
}

function buildKakaoAppUrl(): string {
  return `kakaomap://route?ep=${HELIA_DESTINATION.lat},${HELIA_DESTINATION.lng}&by=car`
}

function buildKakaoIntentUrl(fallbackUrl: string): string {
  const encodedFallbackUrl = encodeURIComponent(fallbackUrl)

  return [
    `intent://route?ep=${HELIA_DESTINATION.lat},${HELIA_DESTINATION.lng}&by=car#Intent`,
    'scheme=kakaomap',
    'action=android.intent.action.VIEW',
    'category=android.intent.category.BROWSABLE',
    'package=net.daum.android.map',
    `S.browser_fallback_url=${encodedFallbackUrl}`,
    'end',
  ].join(';')
}

function buildKakaoFallbackUrl(): string {
  return `https://map.kakao.com/link/to/${encodeURIComponent(HELIA_DESTINATION.name)},${HELIA_DESTINATION.lat},${HELIA_DESTINATION.lng}`
}

function buildAppleMapsUrl(): string {
  const params = new URLSearchParams({
    daddr: `${HELIA_DESTINATION.lat},${HELIA_DESTINATION.lng}`,
    q: HELIA_DESTINATION.name,
    dirflg: 'd',
  })

  return `https://maps.apple.com/?${params.toString()}`
}
