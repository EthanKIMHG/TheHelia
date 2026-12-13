'use client'

import { useContent } from '@/context/content'
import { originalMap } from '@/lib/cms/content'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Locale } from '@/components/header/types'
import s from '../Helia.module.css'

const SITE_URL = 'https://thehelia.co.kr'
const MAP_APP_FALLBACK_DELAY = 1200
type MapProviderId = 'naver' | 'kakao' | 'apple'

const MAP_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3174.8384058135257!2d126.95109607716499!3d37.275258840774896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x277bcbed795ddd7%3A0xad9cdb91d0fde45f!2z642U7Zes66as7JWEIOyCsO2bhOyhsOumrOybkA!5e0!3m2!1sko!2sus!4v1760246577990!5m2!1sko!2sus'
export function LocationHeader({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'manual'>('idle')
  const { contact, copy } = useContent()
  const { address } = copy
  const { openMapRoute, buildNaverFallbackUrl, buildKakaoFallbackUrl, buildAppleMapsUrl } = mapRoutes(contact)
  const map = contact.name === originalMap.name && contact.lat === originalMap.lat && contact.lng === originalMap.lng
    ? (ko ? MAP_URL : MAP_URL.replace(/!1sko/g, '!1sen'))
    : `https://www.google.com/maps?q=${contact.lat},${contact.lng}&hl=${locale}&output=embed`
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
        <span className={s.label}>The Helia</span>
        <h1 lang="en">Getting <em>Here</em></h1>
        <h2>{ko ? '오시는 길' : 'Directions'}</h2>
        <address>
          {address}<br />
          {copy.building}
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
      <iframe title={ko ? '더헬리아 위치 지도' : 'Map of The Helia'} src={map}
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </header>
  )
}

export function LocationPageShowcase({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const { contact, copy } = useContent()
  const steps = [
    {
      title: ko ? '자동차와 주차' : 'Driving & parking',
      text: copy.parking,
    },
    {
      title: ko ? '대중교통' : 'By bus',
      text: copy.bus,
    },
    {
      title: ko ? '건물에 도착하면' : 'When you arrive',
      text: copy.arrival,
    },
  ]

  return (
    <>
      <section className={s.visits} aria-label={ko ? '방문 상담' : 'Visits'}>
        <div>
          <h2>{ko ? '방문 상담' : 'Visits by appointment'}</h2>
          <p>{ko ? '평일' : 'Weekdays'} {contact.weekday} · {ko ? '주말·공휴일' : 'Weekends & holidays'} {contact.weekend}</p>
        </div>
        <a href={`tel:${contact.phone}`} className={s.tel}>{contact.phone}</a>
        <a href={contact.booking} className={s.book} target="_blank" rel="noopener noreferrer">
          {ko ? '네이버로 방문 예약' : 'Book on Naver'}<ArrowUpRight />
        </a>
      </section>
      <section className={s.arrival}>
        <figure>
          <div className={s.photo}>
            <Image src="/img/location2.webp" alt={copy.building} fill sizes="(max-width: 850px) 88vw, 40vw" />
          </div>
          <figcaption>{copy.building}</figcaption>
        </figure>
        <div>
          <span className={s.label}>Arrival guide</span>
          <h2>{ko ? '방문 안내' : 'Arrival guide'}</h2>
          <ol>{steps.map(({title, text}, i) => (
            <li key={title}>
              <span aria-hidden>0{i+1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}</ol>
          <p className={s.note}>{ko ? `카카오톡 문의는 ID 검색에서 ${contact.kakao}를 찾아주세요.` : `For KakaoTalk enquiries, search for the ID ${contact.kakao}.`}</p>
        </div>
      </section>
    </>
  )
}

function mapRoutes(destination: typeof originalMap) {
  return { openMapRoute, buildNaverFallbackUrl, buildKakaoFallbackUrl, buildAppleMapsUrl }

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
      dlat: destination.lat,
      dlng: destination.lng,
      dname: destination.name,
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
    return `https://map.naver.com/p/search/${encodeURIComponent(destination.name)}`
  }

  function buildKakaoAppUrl(): string {
    return `kakaomap://route?ep=${destination.lat},${destination.lng}&by=car`
  }

  function buildKakaoIntentUrl(fallbackUrl: string): string {
    const encodedFallbackUrl = encodeURIComponent(fallbackUrl)

    return [
      `intent://route?ep=${destination.lat},${destination.lng}&by=car#Intent`,
      'scheme=kakaomap',
      'action=android.intent.action.VIEW',
      'category=android.intent.category.BROWSABLE',
      'package=net.daum.android.map',
      `S.browser_fallback_url=${encodedFallbackUrl}`,
      'end',
    ].join(';')
  }

  function buildKakaoFallbackUrl(): string {
    return `https://map.kakao.com/link/to/${encodeURIComponent(destination.name)},${destination.lat},${destination.lng}`
  }

  function buildAppleMapsUrl(): string {
    const params = new URLSearchParams({
      daddr: `${destination.lat},${destination.lng}`,
      q: destination.name,
      dirflg: 'd',
    })

    return `https://maps.apple.com/?${params.toString()}`
  }
}
