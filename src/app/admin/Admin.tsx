'use client'

import { HeliaLogo } from '@/components/common/HeliaLogo'
import { ArrowUpRight, Banknote, BedDouble, BookOpen, Bell, Check, ChevronRight, CircleHelp, FilePenLine, Gift, LogOut, MapPin, Phone, RotateCcw, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Locale } from '@/components/header/types'
import type { Content, Snapshot } from '@/lib/cms/content'
import type { SuiteId } from '@/lib/cms/facilities'
import { guideReview } from '@/lib/cms/guide'
import { validate } from '@/lib/cms/validate'
import { GuideEditor } from './GuideEditor'
import { changes } from './fields'
import { Popup, Questions, Rates, RoomEditor, TextEditor } from './Editors'
import s from './Admin.module.css'

const pages = [
  { id:'rates', label:'이용 요금', icon:Banknote, hint:'객실과 스파 요금은 한국어와 영어 페이지에 함께 적용됩니다.', path:'/reservation/price' },
  { id:'benefits', label:'혜택 및 추가 비용', icon:Gift, hint:'할인 행사, 추가 요금, 객실별 서비스를 관리합니다.', path:'/reservation/price' },
  { id:'contact', label:'연락처 및 상담 시간', icon:Phone, hint:'예약과 문의에 사용하는 연락처 및 상담 시간을 관리합니다.', path:'/reservation' },
  { id:'location', label:'오시는 길', icon:MapPin, hint:'홈, 하단 주소, 길찾기와 방문 안내에 반영됩니다.', path:'/the-helia/location' },
  { id:'copy', label:'홈 및 예약 문구', icon:FilePenLine, hint:'첫 화면 소개와 상담 예약 전 안내 문구를 관리합니다.', path:'' },
  { id:'room', label:'객실 편집', icon:BedDouble, hint:'객실 사진 아래에 표시되는 네 개의 제목과 목록을 수정합니다. 항목마다 줄을 바꿔 주세요.', path:'/room-suites/' },
  { id:'faq', label:'자주 묻는 질문', icon:CircleHelp, hint:'언어별로 주제명과 각 주제의 질문, 답변을 수정합니다.', path:'/stories/faq' },
  { id:'guide', label:'이용·시설 안내', icon:BookOpen, hint:'모바일 화면에서 항목을 선택하고 연필 버튼으로 수정하세요. 저장하면 QR 안내 페이지에 반영됩니다.', path:'/guide' },
  { id:'notice', label:'공지 팝업', icon:Bell, hint:'언어별로 홈에 표시할 팝업과 게시 순서를 설정합니다.', path:'' },
]
const brand = <HeliaLogo variant="wordmark" className={s.brand} label="The Helia" />

async function request(method:string, body?:object) {
  const response = await fetch('/api/admin',{
    method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(body), cache:'no-store',
  })
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || '요청을 처리하지 못했습니다.')
  return result as Snapshot
}

async function uploadMedia(data:Content) {
  const result = structuredClone(data)
  for (const notice of [...result.ko.notices, ...result.en.notices]) {
    for (const key of ['image','file'] as const) {
      if (!notice[key].startsWith('blob:')) continue
      const file = await (await fetch(notice[key])).blob()
      const response = await fetch('/api/admin',{method:'PATCH',body:file})
      const upload = await response.json()
      if (!response.ok) throw new Error(upload.message || '파일을 업로드하지 못했습니다.')
      notice[key] = upload.id
    }
  }
  return result
}

export function Admin() {
  const [saved, setSaved] = useState<Snapshot>()
  const [draft, setDraft] = useState<Content>()
  const [page,setPage] = useState(pages[0])
  const [suite,setSuite] = useState<SuiteId>('vip')
  const [locale,setLocale] = useState<Locale>('ko')
  const [busy,setBusy] = useState(true)
  const [message,setMessage] = useState('')
  const [success,setSuccess] = useState(false)
  const review = useRef<HTMLDialogElement>(null)
  const diff = saved && draft ? changes(saved.data,draft) : []
  const checks = saved && draft ? guideReview(saved.data.guide, draft.guide) : []
  const [approved, setApproved] = useState(false)
  const dirty = diff.length > 0
  const issue = draft && dirty ? validate(draft,true) : ''
  const url = page.id === 'guide' ? '/guide' : '/'+locale+page.path+(page.id==='room' ? suite+'#glance' : '')

  const previews = useRef<string[]>([])
  useEffect(()=>{
    const active = draft ? [...draft.ko.notices, ...draft.en.notices].flatMap(n=>[n.image,n.file]).filter(id=>id.startsWith('blob:')) : []
    previews.current.filter(id=>!active.includes(id)).forEach(id=>URL.revokeObjectURL(id))
    previews.current=active
  },[draft])
  useEffect(()=>()=>previews.current.forEach(id=>URL.revokeObjectURL(id)),[])

  function load(value:Snapshot) { setSaved(value); setDraft(value.data) }
  useEffect(()=>{
    let active = true
    request('GET').then(value=>{ if(active) load(value) }).catch(e=>{
      if(active && e.message !== '로그인이 필요합니다.') setMessage(e.message)
    }).finally(()=>{ if(active) setBusy(false) })
    return ()=>{active=false}
  },[])
  useEffect(()=>{
    if (!dirty) return
    function warn(e:BeforeUnloadEvent) { e.preventDefault(); e.returnValue = true }
    window.addEventListener('beforeunload',warn)
    return ()=>window.removeEventListener('beforeunload',warn)
  },[dirty])

  async function submit(method:'POST'|'PUT'|'DELETE', body?:object) {
    if (method==='DELETE' && dirty && !confirm('저장하지 않은 변경 내용을 버리고 로그아웃할까요?')) return
    setBusy(true)
    setMessage('')
    try {
      if (method==='PUT' && saved && draft) body = {version:saved.version, data:await uploadMedia(draft), guideReviewed:checks.length > 0 && approved}
      const value = await request(method,body)
      if (method==='DELETE') {
        setDraft(undefined)
        setSaved(undefined)
        setSuccess(false)
      } else {
        load(value)
        setSuccess(method==='PUT')
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : '요청을 처리하지 못했습니다.')
    } finally {
      review.current?.close()
      setBusy(false)
    }
  }
  if (!saved || !draft) return <main className={s.login}>
    <div className={s.photo} />
    <form onSubmit={e=>{
      e.preventDefault()
      submit('POST',{password:new FormData(e.currentTarget).get('password')})
    }}>
      <div className={s.kicker}>
        <HeliaLogo variant="symbol" className={s.symbol} />
        THE HELIA &nbsp; / &nbsp; ADMIN
      </div>
      <h1>사이트 관리</h1>
      <label className={s.field}>관리자 비밀번호<input name="password" type="password" required autoComplete="current-password"/></label>
      {message && <p role="alert" className={s.error}>{message}</p>}
      <button className={s.primary} disabled={busy}>{busy ? '확인 중…' : '로그인'}<ChevronRight/></button>
      <a href="/ko">홈페이지로 돌아가기 <ArrowUpRight/></a>
    </form>
  </main>

  function update(patch:Partial<Content>) {
    setDraft(d=>d && {...d,...patch})
    setSuccess(false)
    setMessage('')
  }
  const props = {data:draft,locale,update}
  const last = saved.version && new Date(saved.version).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})
  return <div className={s.shell}>
    <header className={s.top}>
      {brand}
      <div className={s.breadcrumb}>사이트 관리 <ChevronRight/> <b>{page.label}</b></div>
      <a href={url} target="_blank" rel="noreferrer">사이트 보기 <ArrowUpRight/></a>
      <button disabled={busy} onClick={()=>submit('DELETE')} aria-label="로그아웃"><LogOut/><span>로그아웃</span></button>
    </header>
    <div className={s.layout}>
      <aside className={s.sidebar}>
        <label className={s.mobileMenu}>관리 메뉴
          <select value={page.id} onChange={e=>setPage(pages.find(item=>item.id===e.target.value)!)}>
            {pages.map(item=><option value={item.id} key={item.id}>{item.label}</option>)}
          </select>
        </label>
        <nav aria-label="관리 메뉴">{['운영 정보','사이트 콘텐츠'].map((group,i)=>
          <div key={group}>
            <h2>{group}</h2>
            {pages.slice(i?4:0,i?pages.length:4).map(item=>
              <button key={item.id} aria-current={page===item ? 'page':undefined}
                onClick={()=>{setPage(item); window.scrollTo(0,0)}}>
                <item.icon/>{item.label}
              </button>)}
          </div>)}</nav>
        <div className={s.published}>최근 반영 <strong>{last || '기본 콘텐츠 사용 중'}</strong></div>
      </aside>
      <main className={s.main}>
        <div className={s.heading}>
          <div><h1>{page.label}</h1><p>{page.hint}</p></div>
          {page.id !== 'guide' && <div className={s.languages}>{(['ko','en'] as const).map(l=>
            <button key={l} aria-pressed={l===locale} onClick={()=>setLocale(l)}>{l==='ko'?'한국어':'English'}</button>)}</div>}
        </div>
        <div className={s.workspace}>
          {page.id==='guide' ? <GuideEditor guide={draft.guide} saved={saved.data.guide} onChange={guide => update({ guide })}/> :
            page.id==='room' ? <RoomEditor {...props} suite={suite} setSuite={setSuite}/> :
            page.id==='rates' ? <Rates {...props}/> : page.id==='notice' ? <Popup key={locale} {...props}/> :
            page.id==='faq' ? <Questions {...props} key={locale}/> : <TextEditor page={page.id} {...props}/>}
        </div>
        <div className={s.actions}>
          <div role="status">
            {message || issue ? <span className={s.error}>{message || issue}</span> :
              dirty ? <span className={s.pending}>변경 {diff.length}건</span> :
              <span className={s.done}><Check/>{success?'사이트에 반영했습니다':'변경 사항 없음'}</span>}
          </div>
          <button className={s.secondary} disabled={!dirty || busy} onClick={()=>{
            if(confirm('모든 메뉴의 변경 내용을 마지막 반영 상태로 되돌릴까요?')) {setDraft(saved.data); setMessage('')}
          }}><RotateCcw/>되돌리기</button>
          <button className={s.primary} disabled={!dirty || !!issue || busy} onClick={()=>{setApproved(false); review.current?.showModal()}}>
            <Check/>{page.id === 'guide' ? '변경 검토 및 저장' : '변경 검토'}</button>
        </div>
      </main>
    </div>
    <dialog ref={review} className={s.review} aria-labelledby="review-title" onCancel={e=>{if (busy) e.preventDefault()}}>
      <div className={s.panelTitle}><h2 id="review-title">변경 내용 확인 · {diff.length}건</h2>
        <button disabled={busy} aria-label="닫기" onClick={()=>review.current?.close()}><X/></button></div>
      <div className={s.compare}>
        {saved.data.guide !== draft.guide && <p className={s.reviewHint}>모든 메뉴의 변경 사항이 함께 저장되며 사이트에 바로 반영됩니다.</p>}
        {diff.map(({label,before,after},i)=><div key={i}>
          <b>{label}</b><div><p><small>기존</small>{before || '—'}</p><p><small>변경</small>{after || '—'}</p></div>
        </div>)}
      </div>
      {!!checks.length && <label className={s.approval}>
        <input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/>
        <span>{checks.map((check,i)=><span key={i}>{check}</span>)}</span>
      </label>}
      <div className={s.actions}>
        <button className={s.secondary} disabled={busy} onClick={()=>review.current?.close()}>계속 수정</button>
        <button className={s.primary} disabled={busy || (!!checks.length && !approved)} onClick={()=>submit('PUT')}>
          <Send/>{busy ? '반영 중…' : saved.data.guide !== draft.guide ? '저장하고 사이트에 반영' : '사이트에 반영'}</button>
      </div>
    </dialog>
  </div>
}
