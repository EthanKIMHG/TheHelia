import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, Eye, Plus, Trash2 } from 'lucide-react'
import { NoticeDialog } from '@/components/common/HomeNotice'
import { Hours, Schedule, Upload } from './Controls'
import { destinations, koreaMinute, newNotice, noticeActive, periods, roomImages, roomTypes, spaPeriods, spaTypes, topics,
  type Content, type Copy, type Notice } from '@/lib/cms/content'
import type { Locale } from '@/components/header/types'
import { suiteIds, type SuiteId, type FacilityGroup } from '@/lib/cms/facilities'
import { contactLabels, copyLabels, noticeName } from './fields'
import s from './Admin.module.css'

type EditProps = { data: Content, locale: Locale, update: (patch:Partial<Content>) => void }
type FieldProps = { label:string, value:string, set:(v:string)=>void, rows?:number, type?:string, hint?:string, max?:number }
function Field({label,value,set,rows,type='text',hint,max=4000}: FieldProps) {
  const props = {value, maxLength:max, onChange:(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(e.target.value)}
  return <label className={s.field}>
    <span>{label}</span>
    {rows ? <textarea rows={rows} {...props}/> : <input type={type} {...props}/>}
    {hint && <small>{hint}</small>}
  </label>
}

function Panel({title, note, children}:{title:string, note?:string, children:React.ReactNode}) {
  return <section className={s.panel}>
    <div className={s.panelTitle}><h2>{title}</h2>{note && <small>{note}</small>}</div>
    <div className={s.fields}>{children}</div>
  </section>
}

export function Rates({ data, update, locale }: EditProps) {
  const [tab,setTab] = useState<'rooms'|'spa'>('rooms')
  const room = tab === 'rooms'
  const headers = room ? periods : spaPeriods
  const names = room ? roomTypes : spaTypes.map(name=>name+' Course')
  function edit(i:number,j:number,v:string) {
    const matrix = data[tab].map(row=>row.slice())
    matrix[i][j] = v
    update({[tab]:matrix})
  }
  return <>
    <div className={s.tabs}>
      <button aria-pressed={room} onClick={()=>setTab('rooms')}>객실 요금</button>
      <button aria-pressed={!room} onClick={()=>setTab('spa')}>스파 요금</button>
    </div>
    <section className={s.panel}>
      <div className={s.panelTitle}><h2>{room ? '객실별 이용 요금' : '코스별 이용 요금'}</h2><small>단위 · 만원</small></div>
      <div className={s.matrix} style={{'--cols':headers.length} as React.CSSProperties}>
        <div className={s.columns}><span>{room ? '객실' : '코스'}</span>{headers.map(h=><span key={h}>{h}</span>)}</div>
        {data[tab].map((row,i)=><div className={s.rate} key={names[i]}>
          <div>{room && <Image src={roomImages[i]} width={84} height={58} alt=""/>}<strong>{names[i]}</strong></div>
          {row.map((price,j)=><label key={j}>
            <span>{headers[j]}</span>
            <input inputMode="numeric" maxLength={5} placeholder={!room && j===2 ? '미제공' : ''}
              aria-label={names[i]+' '+headers[j]+' (만원)'} value={price} onChange={e=>edit(i,j,e.target.value)}/>
          </label>)}
        </div>)}
      </div>
      <div className={s.footnote}>{room ? '2주 요금은 가격 페이지 상단의 객실 카드에도 표시됩니다.' : '가격 페이지의 정상가에는 패키지 열 금액이 표시됩니다. 산전 예약을 받지 않는 코스는 해당 칸을 비워 두세요.'}</div>
    </section>
    {!room && <Panel title="할인율 안내" note="금액 변경 시 할인 문구도 확인해 주세요.">
      <div className={s.pair}>{(['packageLabel','preLabel'] as const).map(key=>
        <Field key={key} value={data[locale][key]} label={copyLabels[key]} set={v=>update({[locale]:{...data[locale],[key]:v}})} hint="표시하지 않으면 비워 두세요."/>)}</div>
    </Panel>}
  </>
}

export function RoomEditor({ data, locale, update, suite, setSuite }: EditProps & {
  suite: SuiteId
  setSuite: (id: SuiteId) => void
}) {
  const rooms = data.facilities[locale]
  const groups = rooms[suite]
  function edit(index: number, patch: Partial<FacilityGroup>) {
    const next = groups.map((group, i) => i === index ? { ...group, ...patch } : group)
    update({ facilities: { ...data.facilities, [locale]: { ...rooms, [suite]: next } } })
  }
  return <>
    <div className={s.tabs}>
      {suiteIds.map(id => <button key={id} aria-pressed={suite === id} onClick={() => setSuite(id)}>
        {id.toUpperCase()}
      </button>)}
    </div>
    <div className={s.pair}>
      {groups.map(({ title, items }, i) => (
        <Panel key={i} title={title || '제목 입력'} note={`사진 아래 · ${i + 1}번째 열`}>
          <Field label="제목" value={title} set={value => edit(i, { title: value })} />
          <Field label="목록" rows={7} value={items} set={value => edit(i, { items: value })} />
        </Panel>
      ))}
    </div>
  </>
}

export function TextEditor({ data, update, locale, page }: EditProps & {page:string}) {
  const copy = data[locale]
  const write = (patch:Partial<Copy>) => update({[locale]:{...copy,...patch}})
  const field = (key:keyof typeof copyLabels, rows?:number, hint?:string) =>
    <Field label={copyLabels[key]} value={copy[key]} set={v=>write({[key]:v})} rows={rows} hint={hint} max={key==='hero'?80:4000}/>
  const contact = (key:keyof Content['contact']) => <Field label={contactLabels[key]} value={data.contact[key]}
    set={v=>update({contact:{...data.contact,[key]:v}})} max={250}/>
  if (page==='benefits') return <>
    <Panel title="프로모션과 추가 비용" note="항목마다 줄을 바꿔 주세요.">
      {field('promotions',5,'진행 중인 혜택이 없으면 비워 두세요.')}{field('notes',6)}
    </Panel>
    <Panel title="객실별 기본 제공 서비스">
      {roomTypes.map((type,i)=><Field key={type} label={type} rows={7} value={copy.features[i]}
        set={v=>write({features:copy.features.map((item,j)=>i===j?v:item)})}/>)}
    </Panel>
  </>
  if (page==='copy') return <>
    <Panel title="홈 화면">{field('hero',undefined,'사진 위에 표시되는 소개 문구입니다. 최대 80자')}</Panel>
    <Panel title="예약 안내">{field('reservation')}{field('description',3)}{field('visit',3)}{field('preparation',5,'항목마다 줄을 바꿔 주세요.')}</Panel>
  </>
  if (page==='contact') return <>
    <Panel title="연락처와 예약 채널" note="한국어 · 영어 공통">
      <div className={s.pair}>{contact('phone')}{contact('email')}{contact('kakao')}{contact('instagram')}</div>{contact('booking')}
    </Panel>
    <Panel title="상담 시간" note="한국어 · 영어 공통">
      {(['phoneWeekday','phoneWeekend','weekday','weekend','lunch'] as const).map(k=>
        <Hours key={k} label={contactLabels[k]} value={data.contact[k]} lunch={k==='lunch'}
          set={v=>update({contact:{...data.contact,[k]:v}})}/>)}
    </Panel>
    <Panel title="홈 방문 안내"><div className={s.pair}>{field('weekdayNote')}{field('weekendNote')}</div></Panel>
  </>
  return <>
    <Panel title="주소와 길찾기">{field('address')}{field('building')}
      {contact('name')}
      <div className={s.pair}>{contact('lat')}{contact('lng')}</div>
      <small>지도 검색명과 좌표는 언어 공통입니다. 이전 시 주소와 함께 길찾기 좌표도 변경해 주세요.</small>
    </Panel>
    <Panel title="방문 안내">{field('parking',4)}{field('bus',3)}{field('arrival',3)}</Panel>
  </>
}

export function Questions({data,locale,update}:EditProps) {
  const copy = data[locale]
  const [current,select] = useState('')
  function renameTopic(id: string, title: string) {
    const faqTitles = { ...copy.faqTitles, [id]: title }
    update({ [locale]: { ...copy, faqTitles } })
  }
  const write = (faq:Copy['faq'])=>update({[locale]:{...copy,faq}})
  const edit = (id:string,patch:Partial<Copy['faq'][number]>) => write(copy.faq.map(q=>q.id===id?{...q,...patch}:q))
  function add(group:string) {
    const id = crypto.randomUUID()
    write([...copy.faq,{id,group,question:'',answer:''}])
    select(id)
    requestAnimationFrame(()=>document.getElementById('q-'+id)?.scrollIntoView({block:'center'}))
  }
  return <>{topics.map(group=><section key={group.id} className={s.panel} aria-label={copy.faqTitles[group.id] || group[locale]}>
    <div className={s.panelTitle}>
      <label className={s.topicTitle}>주제명
        <input value={copy.faqTitles[group.id]} maxLength={80} placeholder={group[locale]}
          onChange={e => renameTopic(group.id, e.target.value)} />
      </label>
      <button className={s.link} onClick={()=>add(group.id)} disabled={copy.faq.length>=80}><Plus/>질문 추가</button></div>
    {copy.faq.filter(q=>q.group===group.id).map(q=><div className={s.question} id={'q-'+q.id} key={q.id}>
      <button aria-expanded={current===q.id} onClick={()=>select(current===q.id?'':q.id)}>
        <span>Q</span>{q.question || '새 질문'}<ChevronDown/></button>
      {current===q.id && <div className={s.fields}>
        <label className={s.field}>분류<select value={q.group} onChange={e=>edit(q.id,{group:e.target.value})}>
          {topics.map(t=><option key={t.id} value={t.id}>{copy.faqTitles[t.id] || t[locale]}</option>)}</select></label>
        <Field label="질문" value={q.question} set={v=>edit(q.id,{question:v})}/>
        <Field label="답변" value={q.answer} rows={7} set={v=>edit(q.id,{answer:v})}
          hint="전화번호는 {phone}, 카카오톡 ID는 {kakao}로 입력하면 연락처 변경 시 함께 바뀝니다."/>
        <button className={s.danger} disabled={copy.faq.length===1} onClick={()=>{
          if (confirm('이 질문을 삭제할까요? 사이트 반영 전에는 되돌릴 수 있습니다.')) write(copy.faq.filter(item=>item.id!==q.id))
        }}><Trash2/>질문 삭제</button>
      </div>}
    </div>)}
  </section>)}</>
}

function popupStatus(n: Notice) {
  if (!n.enabled) return '게시 안 함'
  if (noticeActive(n)) return '게시 중'
  return n.start+'T'+n.startTime > koreaMinute() ? '게시 예정' : '기간 종료'
}

export function Popup({data,locale,update}:EditProps) {
  const copy = data[locale]
  const { notices } = copy
  const [selected, select] = useState(notices[0]?.id)
  const current = notices.find(item => item.id === selected) ?? notices[0]
  function write(items: Notice[]) {
    update({[locale]: {...copy, notices: items}})
  }
  function add() {
    const item = newNotice(crypto.randomUUID())
    write([...notices, item])
    select(item.id)
  }
  function move(index: number, offset: number) {
    const sorted = [...notices]
    const [item] = sorted.splice(index, 1)
    sorted.splice(index + offset, 0, item)
    write(sorted)
  }
  function remove(item: Notice) {
    if (!confirm('‘'+noticeName(item)+'’ 팝업을 삭제할까요? 사이트 반영 전에는 되돌릴 수 있습니다.')) return
    write(notices.filter(n => n.id !== item.id))
  }
  return <>
    <section className={s.panel}>
      <div className={s.panelTitle}>
        <h2>팝업 목록 · {notices.length}건</h2>
        <button className={s.link} onClick={add}><Plus/>팝업 추가</button>
      </div>
      {!notices.length && <p className={s.footnote}>등록된 팝업이 없습니다.</p>}
      {notices.map((item, i) => <div key={item.id} className={s.popupRow}>
        <button aria-pressed={current.id === item.id} onClick={()=>select(item.id)}>
          <span>{i+1}</span>
          <span>{noticeName(item)}<small>{popupStatus(item)}</small></span>
        </button>
        <button aria-label={i+1+'번 팝업 위로'} disabled={!i} onClick={()=>move(i,-1)}><ArrowUp/></button>
        <button aria-label={i+1+'번 팝업 아래로'} disabled={i===notices.length-1} onClick={()=>move(i,1)}><ArrowDown/></button>
        <button aria-label={i+1+'번 팝업 삭제'} className={s.danger} onClick={()=>remove(item)}><Trash2/></button>
      </div>)}
    </section>
    {current && <PopupEditor key={current.id} locale={locale} n={current} index={notices.indexOf(current)}
      edit={patch=>write(notices.map(item => item === current ? {...item, ...patch} : item))}/>}
  </>
}

function PopupEditor({locale, n, index, edit}: {
  locale: Locale, n: Notice, index: number, edit: (patch: Partial<Notice>) => void
}) {
  const [preview,setPreview] = useState(false)
  return <>
    <Panel title={`팝업 ${index+1} · 게시 설정`}>
      <div className={s.toggle}>
        <label><input type="checkbox" checked={n.enabled} onChange={e=>edit({enabled:e.target.checked})}/> 팝업 게시</label>
        <small>반영 후 상태 · {popupStatus(n)}</small>
      </div>
      <Schedule n={n} edit={edit}/>
    </Panel>
    <Panel title="공지 내용">
      <Upload n={n} edit={edit}/>
      <Field label={n.image?'공지 제목 (선택)':'공지 제목'} value={n.title} set={title=>edit({title})} max={100}
        hint="이미지만 띄우려면 제목과 내용을 모두 비워 두세요."/>
      <Field label={n.image?'내용 (선택)':'내용'} rows={4} value={n.body} set={body=>edit({body})}/>
      <small>선택한 파일은 사이트에 반영할 때 업로드됩니다. 방문자에게 공개할 자료만 선택하세요.</small>
      <div className={s.pair}>
        <label className={s.field}>연결 페이지<select value={n.destination} onChange={e=>edit({destination:e.target.value})}>
          {Object.entries(destinations).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        {n.destination && <Field label="버튼 문구" value={n.button} set={button=>edit({button})} max={40}/>}
      </div>
      <button className={s.secondary} onClick={()=>setPreview(true)}><Eye/>팝업 미리보기</button>
    </Panel>
    {preview && <NoticeDialog locale={locale} notices={[n]} close={()=>setPreview(false)}/>}
  </>
}
