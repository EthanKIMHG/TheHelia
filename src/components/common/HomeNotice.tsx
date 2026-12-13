'use client'

import { HeliaLogo } from '@/components/common/HeliaLogo'
import { TransitionLink } from '@/components/common/TransitionLink'
import { useEffect, useRef, useState } from 'react'
import { assetURL } from '@/lib/cms/attachments'
import { ChevronLeft, ChevronRight, X, Download } from 'lucide-react'
import type { Locale } from '@/components/header/types'
import { useContent } from '@/context/content'
import { koreaDay, noticeActive, type Notice } from '@/lib/cms/content'
import s from './HomeNotice.module.css'

function NoticeCard({ notice, locale, close, hide }: {
  notice: Notice, locale: Locale, close: () => void, hide?: () => void
}) {
  const ko = locale === 'ko'
  const poster = !!notice.image && !notice.title.trim() && !notice.body.trim()
  const label = ko ? '공지사항' : 'Notice'
  const description = notice.imageAlt.trim() || notice.title.trim() || label
  const [failed, setFailed] = useState(false)
  return (
    <section className={s.modal} data-poster={poster || undefined} aria-label={description}>
      <article tabIndex={0}>
        {!poster && <>
          <div className={s.heading}>
            <HeliaLogo variant="symbol" className={s.symbol} />
            <span lang="en">The Helia &nbsp; / &nbsp; Notice</span>
          </div>
          <button type="button" className={s.x} aria-label={ko ? '공지 닫기' : 'Close notice'} onClick={close}><X size={21}/></button>
          <h2>{notice.title.trim() || label}</h2>
        </>}
        {notice.image && (failed
          ? <p className={s.unavailable} role="status">{ko ? '공지 이미지를 불러오지 못했습니다.' : 'Could not load the notice image.'}<br/>{description}</p>
          : <img src={assetURL(notice.image)} alt={description} onError={()=>setFailed(true)}/>)}
        {notice.body.trim() && <p>{notice.body}</p>}
        {notice.file && <a className={s.file} href={assetURL(notice.file)} download={notice.fileName}>
          <Download size={18}/><span>{notice.fileName}</span>
        </a>}
        {notice.destination && <TransitionLink href={'/'+locale+notice.destination} prefetch={false}
          onClick={e => { if (!hide) e.preventDefault() }}>{notice.button} ↗</TransitionLink>}
      </article>
      <footer>
        <button type="button" onClick={hide ?? close}>{ko ? '오늘 하루 보지 않기' : 'Hide for today'}</button>
        <button type="button" onClick={close}>{ko ? '닫기' : 'Close'}</button>
      </footer>
    </section>
  )
}

export function NoticeDialog({ notices, locale, close, dismiss }: {
  notices: Notice[], locale: Locale, close: () => void, dismiss?: (notice: Notice, today: boolean) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(1)
  const ko = locale === 'ko'
  const pages = Math.ceil(notices.length / size)
  const current = Math.min(page, pages - 1)
  const visible = notices.slice(current * size, (current + 1) * size)

  useEffect(() => {
    const wide = matchMedia('(min-width: 980px)')
    function resize() {
      setSize(wide.matches ? 2 : 1)
      setPage(0)
    }
    resize()
    wide.addEventListener('change', resize)
    const dialog = ref.current!
    dialog.showModal()
    return () => {
      wide.removeEventListener('change', resize)
      dialog.close()
    }
  }, [])

  useEffect(() => {
    ref.current?.querySelector('article')?.focus({preventScroll:true})
  }, [current, notices])

  return <dialog className={s.group} ref={ref} onCancel={close} data-lenis-prevent
    aria-label={ko ? '공지사항' : 'Notices'}>
    {notices.length > 1 && <div className={s.toolbar}>
      {pages > 1 && <>
        <button aria-label={ko ? '이전 공지' : 'Previous notices'} disabled={!current}
          onClick={()=>setPage(current-1)}><ChevronLeft size={19}/></button>
        <span aria-live="polite">{current+1} / {pages}</span>
        <button aria-label={ko ? '다음 공지' : 'Next notices'} disabled={current===pages-1}
          onClick={()=>setPage(current+1)}><ChevronRight size={19}/></button>
      </>}
      <button onClick={close}>{ko ? '모두 닫기' : 'Close all'}<X size={18}/></button>
    </div>}
    <div className={s.cards}>
      {visible.map(notice => <NoticeCard key={notice.id} notice={notice} locale={locale}
        close={dismiss ? ()=>dismiss(notice,false) : close}
        hide={dismiss ? ()=>dismiss(notice,true) : undefined}/>)}
    </div>
  </dialog>
}

function hiddenToday(locale: Locale, notice: Notice, save = false) {
  const {id, ...content} = notice
  const key = 'helia-notice-' + locale + (id === 'original' ? '' : '-' + id)
  const fingerprint = koreaDay() + JSON.stringify(content)
  try {
    if (save) localStorage.setItem(key, fingerprint)
    return localStorage.getItem(key) === fingerprint
  } catch {
    return false
  }
}

export function HomeNotice({ locale }: {locale: Locale}) {
  const { copy: { notices } } = useContent()
  const [open, setOpen] = useState<Notice[]>([])
  useEffect(() => {
    setOpen(notices.filter(item => noticeActive(item) && !hiddenToday(locale, item)))
  }, [locale, notices])

  function dismiss(notice: Notice, today: boolean) {
    if (today) hiddenToday(locale, notice, true)
    setOpen(items => items.filter(item => item.id !== notice.id))
  }
  return open.length > 0 && <NoticeDialog notices={open} locale={locale} close={()=>setOpen([])} dismiss={dismiss}/>
}
