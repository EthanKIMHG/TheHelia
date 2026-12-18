'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { useRef, useState, type TouchEvent } from 'react'
import type { Locale } from '@/components/header/types'
import { courses, dishes } from '@/lib/dining'
import { LandingPhoto } from '@/components/home/LandingPhoto'
import s from './DiningGallery.module.css'

const number = (n: number) => String(n).padStart(2,'0')

export function DiningGallery({locale}: {locale: Locale}) {
  const ko = locale === 'ko'
  const [filter, setFilter] = useState(-1)
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const touch = useRef<React.Touch | null>(null)
  const items = filter === -1 ? dishes : dishes.filter(d=>d.course===filter)
  const current = items[index]
  function select(next:number) {
    const target = (next + items.length) % items.length
    setIndex(target)
    const row = strip.current
    const tile = row?.children[target] as HTMLElement | undefined
    if (row && tile) row.scrollLeft = tile.offsetLeft - (row.clientWidth - tile.clientWidth)/2
  }
  function swipe(e:TouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const dx = e.changedTouches[0].clientX-start.clientX
    if (Math.abs(dx) > Math.max(44, Math.abs(e.changedTouches[0].clientY-start.clientY))) select(index + (dx<0 ? 1 : -1))
  }
  const gestures = {
    onTouchStart:(e:TouchEvent) => { touch.current = e.touches.length===1 ? e.touches[0] : null },
    onTouchEnd:swipe,
  }
  function controls() {
    return <div className={s.controls}>
      <button aria-label={ko?'이전 사진':'Previous photo'} onClick={()=>select(index-1)}><ArrowLeft/></button>
      <span aria-live="polite">{number(index+1)} <i>/</i> {number(items.length)}</span>
      <button aria-label={ko?'다음 사진':'Next photo'} onClick={()=>select(index+1)}><ArrowRight/></button>
    </div>
  }
  return (
    <section id="top" className={s.album} aria-label={ko?'더헬리아 식단 사진':'The Helia dining gallery'}
      onKeyDown={e=>{
        if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
          e.preventDefault()
          select(index + (e.key==='ArrowRight'?1:-1))
        }
      }}>
      <header className={s.intro}>
        <h1 lang="en">At Our <em>Table</em></h1>
        <div className={s.filters} role="group" aria-label={ko?'식단 종류':'Meal type'}>
          {[{ko:'전체',en:'All'},...courses].map((c,i)=>
            <button key={c.en} aria-pressed={filter===i-1} onClick={()=>{
              setFilter(i-1)
              setIndex(0)
              if(strip.current) strip.current.scrollLeft=0
            }}>{c[locale]}</button>)}
        </div>
      </header>
      <div className={s.spread}>
        <div className={s.caption}>
          <span lang="en">Nº {number(index+1)} &nbsp; / &nbsp; {courses[current.course].en}</span>
          <h2 aria-live="polite" key={current.src}>{current[locale]}</h2>
          <p>{ko?'더헬리아 식단을 바탕으로 재구성한 예시 이미지입니다. 하루 세 끼와 세 번의 간식은 제철 식재료에 따라 달라집니다.':'These images illustrate sample menus at The Helia. Our three daily meals and three snacks change with the seasons.'}</p>
          {controls()}
        </div>
        <button className={s.main} {...gestures} onClick={()=>{setExpanded(true); dialog.current?.showModal()}} aria-label={ko?'사진 크게 보기':'Enlarge photo'}>
          <LandingPhoto src={current.src} alt={current[locale]} sizes="(max-width:760px) 92vw, 56vw" quality={92} priority zoom/>
          <span><Expand/></span>
        </button>
      </div>
      <div className={s.strip} ref={strip} role="group" aria-label={ko?'사진 선택':'Choose a photo'}>
        {items.map((d,i)=><button key={d.src} aria-pressed={index===i} aria-label={d[locale]} onClick={()=>select(i)}>
          <Image src={d.src} alt="" width={144} height={108} sizes="clamp(80px, 8.8vw, 150px)" quality={86}/>
        </button>)}
      </div>
      <dialog ref={dialog} onClose={()=>setExpanded(false)} className={s.lightbox} data-lenis-prevent aria-label={ko?'식단 사진 확대':'Enlarged photo'}>
        <button className={s.close} aria-label={ko?'닫기':'Close'} onClick={()=>dialog.current?.close()}><X/></button>
        <div className={s.full} {...gestures}>
          {expanded && <LandingPhoto src={current.src} alt={current[locale]} sizes="100vw" eager unoptimized/>}
        </div>
        <footer><span aria-live="polite">{current[locale]}</span>{controls()}</footer>
      </dialog>
    </section>
  )
}
