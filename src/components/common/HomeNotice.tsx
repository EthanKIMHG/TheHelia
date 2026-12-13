'use client'

import { HeliaLogo } from '@/components/common/HeliaLogo'
import { TransitionLink } from '@/components/common/TransitionLink'
import { useEffect, useRef, useState } from 'react'
import { assetURL } from '@/lib/cms/attachments'
import { X, Download } from 'lucide-react'
import type { Locale } from '@/components/header/types'
import { useContent } from '@/context/content'
import { koreaDay, noticeActive, type Notice } from '@/lib/cms/content'
import s from './HomeNotice.module.css'

export function NoticeDialog({ notice, locale, close, hide }: {
  notice: Notice, locale: Locale, close: () => void, hide?: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const article = useRef<HTMLElement>(null)
  const ko = locale === 'ko'
  const poster = !!notice.image && !notice.title.trim() && !notice.body.trim()
  const label = ko ? '공지사항' : 'Notice'
  const description = notice.imageAlt.trim() || notice.title.trim() || label
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    const target = heading.current ?? article.current
    target?.focus({preventScroll:true})
    return () => dialog.close()
  }, [])
  return (
    <dialog className={s.modal} ref={ref} onCancel={close} data-lenis-prevent data-poster={poster || undefined}
      aria-label={poster ? label : undefined} aria-labelledby={poster ? undefined : 'notice-title'}>
      <article ref={article} tabIndex={poster ? -1 : undefined}>
        {!poster && <>
          <div className={s.heading}>
            <HeliaLogo variant="symbol" className={s.symbol} />
            <span lang="en">The Helia &nbsp; / &nbsp; Notice</span>
          </div>
          <button type="button" className={s.x} aria-label={ko ? '공지 닫기' : 'Close notice'} onClick={close}><X size={21}/></button>
          <h2 id="notice-title" ref={heading} tabIndex={-1}>{notice.title.trim() || label}</h2>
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
    </dialog>
  )
}

export function HomeNotice({ locale }: {locale: Locale}) {
  const { copy: { notice } } = useContent()
  const [open, setOpen] = useState(false)
  const key = 'helia-notice-' + locale
  const fingerprint = JSON.stringify(notice)
  useEffect(() => {
    if (!noticeActive(notice)) return
    try {
      if (localStorage.getItem(key) === koreaDay() + fingerprint) return
    } catch { /* Private browsing may disable storage. */ }
    setOpen(true)
  }, [key, fingerprint, notice])

  function hide() {
    try { localStorage.setItem(key, koreaDay() + fingerprint) } catch { /* Close for this visit. */ }
    setOpen(false)
  }
  return open && <NoticeDialog notice={notice} locale={locale} close={() => setOpen(false)} hide={hide}/>
}
