import { Play, X } from 'lucide-react'
import { useRef, useState } from 'react'

import type { Locale } from '@/components/header/types'
import s from './BrandFilm.module.css'

const film = '/film/the-helia.mp4'

export function BrandFilm({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  function show() {
    const player = video.current
    if (!player || !dialog.current) return
    setFailed(false)
    dialog.current.showModal()
    // Attach the source only on a user gesture, including on mobile Safari.
    player.src = film
    void player.play().catch(() => {
      // Native controls remain available when the browser blocks playback.
      if (player.error) setFailed(true)
    })
  }

  function stop() {
    const player = video.current
    if (!player) return
    player.pause()
    player.removeAttribute('src')
    player.load()
  }

  return (
    <>
      <button type="button" className={s.trigger} aria-haspopup="dialog" onClick={show}
        aria-label={ko ? '더헬리아 브랜드 필름 재생, 20초' : 'Play The Helia film, 20 seconds'}>
        <span><Play aria-hidden fill="currentColor" /></span>
        {ko ? '브랜드 필름' : 'Watch film'}
        <small>00:20</small>
      </button>
      <dialog onPointerDown={e => e.stopPropagation()} ref={dialog} className={s.screen} aria-labelledby="film-title" onClose={stop}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <div className={s.player}>
          <div className={s.bar}>
            <h2 id="film-title" lang="en">A Quiet <em>Beginning</em></h2>
            <button type="button" onClick={() => dialog.current?.close()}
              aria-label={ko ? '영상 닫기' : 'Close film'}><X aria-hidden /></button>
          </div>
          <video ref={video} width="1920" height="960" preload="none" playsInline controls
            aria-labelledby="film-title" aria-describedby="film-description"
            onError={e => { if (e.currentTarget.hasAttribute('src')) setFailed(true) }} />
          <p className="sr-only" id="film-description">
            {ko ? '피아노 음악과 함께 더헬리아 입구와 로비, 신생아실, 엄마의 손가락을 쥔 아기 손, 해 질 무렵의 객실이 차례로 보입니다.'
              : 'Piano music accompanies views of the entrance, lobby, nursery, a baby holding a finger, and the suite at dusk.'}
          </p>
          {failed && <a href={film} target="_blank" rel="noreferrer">
            {ko ? '영상이 재생되지 않으면 새 창에서 열어보세요.' : 'Open the film in a new tab.'}
          </a>}
        </div>
      </dialog>
    </>
  )
}
