import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import s from './Retreat.module.css'

type Props = {
  name: string
  onEnd?: () => void
  play?: boolean
  onBlocked?: () => void
}

export const portraitMedia = '(max-aspect-ratio: 3/4)'

export function useAutoplay() {
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
    const update = () => setAllowed(!motion.matches && !connection?.saveData)
    update()
    motion.addEventListener('change', update)
    connection?.addEventListener('change', update)
    return () => {
      motion.removeEventListener('change', update)
      connection?.removeEventListener('change', update)
    }
  }, [])
  return allowed
}

export function AmbientFilm({ name, onEnd, play = true, onBlocked }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const visible = useInView(ref, { amount: .15 })
  const responsive = Boolean(onEnd)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || !visible || !play) return
    const portrait = matchMedia(portraitMedia)
    let cancelled = false
    function update() {
      if (!video || cancelled) return
      if (document.hidden || document.querySelector('dialog[open]')) {
        video.pause()
        return
      }
      const src = '/film/' + name + (responsive && portrait.matches ? '-portrait' : '') + '.mp4'
      if (video.getAttribute('src') !== src) {
        setReady(false)
        video.src = src
      }
      if (video.ended) return
      video.muted = true
      void video.play().catch(error => {
        if (!cancelled && error.name !== 'AbortError') onBlocked?.()
      })
    }
    const dialogs = new MutationObserver(update)
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
    document.addEventListener('visibilitychange', update)
    portrait.addEventListener('change', update)
    update()
    return () => {
      cancelled = true
      video.pause()
      dialogs.disconnect()
      document.removeEventListener('visibilitychange', update)
      portrait.removeEventListener('change', update)
    }
  }, [name, responsive, onBlocked, play, visible])

  return <video className={s.ambient} ref={ref} playsInline muted onEnded={onEnd} preload="none"
    aria-hidden="true" data-ready={ready} onPlaying={() => setReady(true)}
    onError={() => { setReady(false); onBlocked?.() }} />
}
