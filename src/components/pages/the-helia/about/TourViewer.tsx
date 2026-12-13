'use client'

import Image from 'next/image'
import { ArrowUpRight, Move3D, Play, X } from 'lucide-react'
import { useState } from 'react'
import type { Locale } from '@/components/header/types'
import s from '../Helia.module.css'

export function TourViewer({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const media = [
    {
      name: ko ? '3D 소개 영상' : 'Watch the film',
      source: 'https://www.youtube-nocookie.com/embed/LYfst6ZKr1E?autoplay=1&playsinline=1',
      link: 'https://youtu.be/LYfst6ZKr1E',
      icon: Play,
    },
    {
      name: ko ? '가상 투어' : 'Virtual tour',
      source: 'https://my.matterport.com/show/?m=R4vpe9ettqP',
      link: 'https://my.matterport.com/show/?m=R4vpe9ettqP',
      icon: Move3D,
    },
  ]
  const [selected, setSelected] = useState<number | null>(null)
  const active = selected === null ? null : media[selected]

  return (
    <section id="tour" className={s.tour}>
      <div>
        <h2 lang="en">Inside <br /><em>The Helia</em></h2>
        <p>{ko ? '영상으로 공간을 둘러보거나 가상 투어에서 가고 싶은 곳을 직접 선택해 보세요.' :
          'Watch a guided introduction or explore the rooms at your own pace in the virtual tour.'}</p>
        <div className={s.switch}>
          {media.map(({ name, icon: Icon }, i) => (
            <button type="button" key={name} aria-pressed={i === selected}
              onClick={() => setSelected(i === selected ? null : i)}>
              {i === selected ? <X /> : <Icon />}{name}
              {i === selected && <small>{ko ? '닫기' : 'Close'}</small>}
            </button>
          ))}
        </div>
      </div>
      <div className={s.screen}>
        {active ? <>
          <iframe key={active.source} title={active.name} src={active.source}
            allow="autoplay; encrypted-media; picture-in-picture; xr-spatial-tracking" allowFullScreen />
          <a href={active.link} target="_blank" rel="noopener noreferrer">
            {ko ? '새 창에서 열기' : 'Open in a new tab'}<ArrowUpRight />
          </a>
        </> : (
          <button type="button" aria-label={ko ? '소개 영상 재생' : 'Play introduction'} onClick={() => setSelected(0)}>
            <Image src="/img/main/homepage_1.jpg" fill sizes="(max-width: 900px) 88vw, 56vw" alt="" />
            <span><Play /></span>
          </button>
        )}
      </div>
    </section>
  )
}
