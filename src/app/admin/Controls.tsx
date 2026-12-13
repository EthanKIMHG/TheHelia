import { useRef, useState } from 'react'
import { FileDown, Paperclip, X } from 'lucide-react'
import { koreaDay, type Notice } from '@/lib/cms/content'
import { assetURL, fileTypes, imageTypes, maxUpload } from '@/lib/cms/attachments'
import { validHours } from '@/lib/cms/validate'
import s from './Admin.module.css'

const pad = (n:number) => String(n).padStart(2,'0')
const range = (n:number) => Array.from({length:n},(_,i)=>i)
const minuteOptions = range(60).map(pad)
const hourOptions = range(24).map(pad)
const daysIn = (year:number, month:number) => new Date(Date.UTC(year,month,0)).getUTCDate()

function Clock({label,value,set}:{label:string,value:string,set:(v:string)=>void}) {
  const [h,m] = value.split(':')
  return <div className={s.clock}>
    <select aria-label={label+' 시'} value={h} onChange={e=>set(e.target.value+':'+m)}>
      {hourOptions.map(v=><option key={v} value={v}>{v}시</option>)}
    </select>
    <select aria-label={label+' 분'} value={m} onChange={e=>set(h+':'+e.target.value)}>
      {minuteOptions.map(v=><option key={v} value={v}>{v}분</option>)}
    </select>
  </div>
}

export function Hours({label,value,set,lunch=false}:{label:string,value:string,set:(v:string)=>void,lunch?:boolean}) {
  const enabled = !!value && value!=='휴무'
  const [start,end] = validHours(value) || /^\d\d:\d\d - \d\d:\d\d$/.test(value) ? value.split(' - ') : ['09:00','18:00']
  return <fieldset className={s.hourRow}>
    <legend>{label}</legend>
    <label><input type="checkbox" checked={!enabled}
      onChange={e=>set(e.target.checked ? (lunch?'':'휴무') : (lunch?'12:00 - 13:00':'10:00 - 19:00'))}/>
      {lunch?'없음':'휴무'}</label>
    {enabled && <>
      <Clock label={label+' 시작'} value={start} set={v=>set(v+' - '+end)}/>
      <span>–</span>
      <Clock label={label+' 종료'} value={end} set={v=>set(start+' - '+v)}/>
    </>}
    {enabled && !validHours(value) && <small className={s.error}>현재 설정 {value} · 시간을 다시 선택해 주세요.</small>}
  </fieldset>
}

function DateTime({start,day,time,change}:{start:boolean,day:string,time:string,change:(day:string,time:string)=>void}) {
  const label = start?'시작':'종료'
  const today = koreaDay()
  const [year,month,date] = (day || today).split('-').map(Number)
  const years = range(12).map(i=>Number(today.slice(0,4))-2+i)
  if (!years.includes(year)) years.push(year)
  const selectDay = (y:number,m:number,d:number) =>
    change([y,pad(m),pad(Math.min(d,daysIn(y,m)))].join('-'),time)
  return <fieldset className={s.schedule}>
    <legend>{label} 일시</legend>
    <select aria-label={label+' 방식'} value={day?'date':'auto'}
      onChange={e=>change(e.target.value==='auto'?'':today,start?'00:00':'23:59')}>
      <option value="auto">{start?'반영 즉시':'종료일 없음'}</option>
      <option value="date">날짜와 시간 선택</option>
    </select>
    {day && <>
      <div className={s.calendar}>
        <select aria-label={label+' 연도'} value={year} onChange={e=>selectDay(+e.target.value,month,date)}>
          {years.map(y=><option key={y} value={y}>{y}년</option>)}
        </select>
        <select aria-label={label+' 월'} value={month} onChange={e=>selectDay(year,+e.target.value,date)}>
          {range(12).map(i=><option key={i} value={i+1}>{i+1}월</option>)}
        </select>
        <select aria-label={label+' 일'} value={date} onChange={e=>selectDay(year,month,+e.target.value)}>
          {range(daysIn(year,month)).map(i=><option key={i} value={i+1}>{i+1}일</option>)}
        </select>
      </div>
      <Clock label={'공지 '+label} value={time} set={t=>change(day,t)}/>
    </>}
  </fieldset>
}

export function Schedule({n,edit}:{n:Notice,edit:(patch:Partial<Notice>)=>void}) {
  function period(days:number) {
    const today = koreaDay()
    const last = new Date(Date.parse(today)+(days-1)*86400000).toISOString().slice(0,10)
    edit({start:days?today:'', end:days?last:'',startTime:'00:00',endTime:'23:59'})
  }
  return <>
    <div className={s.presets}>{['기간 제한 없음','오늘 하루','7일간','30일간'].map((v,i)=>
      <button key={v} className={s.secondary} onClick={()=>period([0,1,7,30][i])}>{v}</button>)}</div>
    <div className={s.pair}>
      <DateTime start day={n.start} time={n.startTime} change={(start,startTime)=>edit({start,startTime})}/>
      <DateTime start={false} day={n.end} time={n.endTime} change={(end,endTime)=>edit({end,endTime})}/>
    </div>
    <small>한국 시간 기준입니다. 선택한 종료 시각의 마지막 초까지 표시됩니다.</small>
  </>
}

const accepted = [...imageTypes, ...fileTypes, '.png', '.jpg', '.jpeg', '.webp', '.pdf', '.txt']

export function Upload({n,edit}:{n:Notice,edit:(patch:Partial<Notice>)=>void}) {
  const [error,setError]=useState('')
  const ref=useRef<HTMLInputElement>(null)

  function choose(file:File) {
    setError('')
    const image = imageTypes.includes(file.type)
    if ((!image && !fileTypes.includes(file.type)) || !file.size || file.size>maxUpload) {
      setError('파일 형식과 용량을 확인해 주세요. 파일당 최대 4MB까지 가능합니다.')
      return
    }
    const id = URL.createObjectURL(file)
    if (image) edit({image:id,imageName:file.name,imageAlt:''})
    else edit({file:id,fileName:file.name})
  }

  return <div className={s.upload}>
    <div>
      <b>첨부 파일</b>
      <small>PNG · JPG · WebP · PDF · TXT · 각 4MB까지</small>
      <input hidden type="file" ref={ref} accept={accepted.join(',')} aria-label="첨부 파일 선택"
        onChange={e=>{ const file=e.target.files?.[0]; if(file) choose(file); e.target.value='' }}/>
      <button type="button" className={s.secondary} onClick={()=>ref.current?.click()}>
        <Paperclip/>파일 선택
      </button>
    </div>
    <small>이미지는 팝업에 바로 표시되고 PDF와 TXT는 다운로드로 제공됩니다. 이미지와 문서는 하나씩 등록할 수 있고, 같은 종류를 다시 선택하면 교체됩니다.</small>
    {error && <span role="alert" className={s.error}>{error}</span>}
    {n.image && <>
      <div className={s.selected}>
        <img src={assetURL(n.image)} alt="선택한 공지 이미지"/>
        <span>{n.imageName}</span>
        <button type="button" aria-label="공지 이미지 제거" onClick={()=>edit({image:'',imageName:'',imageAlt:''})}><X/></button>
      </div>
      <label className={s.field}>이미지 설명 (선택)<input value={n.imageAlt} maxLength={250}
        placeholder="화면 읽기 프로그램을 위해 안내 내용을 적어 주세요" onChange={e=>edit({imageAlt:e.target.value})}/></label>
    </>}
    {n.file && <div className={s.selected}>
      <FileDown/>
      <a href={assetURL(n.file)} download={n.fileName}>{n.fileName}</a>
      <button type="button" aria-label="첨부 문서 제거" onClick={()=>edit({file:'',fileName:''})}><X/></button>
    </div>}
  </div>
}
