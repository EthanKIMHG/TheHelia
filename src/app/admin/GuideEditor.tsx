import { ArrowLeft, Check, Eye, Pencil, Smartphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { guideFields, guideTitle, validateGuide, type GuideContent } from '@/lib/cms/guide'
import { GuideHome, GuideSheet } from '../guide/GuideView'
import g from '../guide/Guide.module.css'
import a from './Admin.module.css'
import s from './GuideEditor.module.css'

type Props = {
  guide: GuideContent
  saved: GuideContent
  onChange: (value: GuideContent) => void
}

function Detail({ guide, id }: { guide: GuideContent, id: string }) {
  return (
    <div data-guide className={`${g.guide} ${s.detail}`}>
      <GuideSheet key={id} guide={guide} id={id} preview />
    </div>
  )
}

function EditDialog({ guide, id, cancel, apply }: {
  guide: GuideContent
  id: string
  cancel: () => void
  apply: (value: GuideContent) => void
}) {
  const [copy, setCopy] = useState(guide)
  const [preview, setPreview] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const fields = guideFields(copy, id)
  const original = guideFields(guide, id)
  const dirty = fields.some((field, i) => field.value !== original[i].value)
  const issue = validateGuide(copy)
  const notice = copy.topics.find(topic => topic.id === id)?.notice
  useEffect(() => {
    const dialog = modal.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  function edit(index: number, value: string) {
    const next = structuredClone(copy)
    guideFields(next, id)[index].set(value)
    setCopy(next)
  }

  return (
    <dialog ref={modal} className={s.modal} aria-labelledby="guide-editor"
      onCancel={e => { e.preventDefault(); cancel() }}>
      <div className={s.form}>
        <div className={s.bar}>
          <h2 id="guide-editor">{guideTitle(guide, id)} 편집</h2>
          <button className={s.toggle} onClick={() => setPreview(!preview)}>
            {preview ? <><ArrowLeft />입력</> : <><Eye />미리보기</>}
          </button>
        </div>
        <div className={s.columns} data-preview={preview}>
          <section className={s.live} aria-label="실시간 미리보기">
            <h3><Smartphone aria-hidden />실시간 미리보기</h3>
            {id === 'schedule' && !issue && <p className={s.caption}>{copy.heading}</p>}
            {issue ? <p>입력 내용을 확인하면 미리보기가 다시 표시돼요.</p> : <Detail id={id} guide={copy} />}
          </section>
          <div className={s.inputs}>
            <p>공개 안내에 들어갈 문구만 입력해 주세요. 접속 정보나 링크는 입력할 수 없어요.</p>
            {id === 'internet' && <p>객실 안내문 위치나 문의 방법만 한글로 적어 주세요. 네트워크 이름과 접속 정보는 공개하거나 저장할 수 없어요.</p>}
            {notice && <p>운영 기준을 확인한 뒤에만 ‘운영 확인 완료’를 선택하세요. 확정 문구가 기존 비교를 대신합니다. 본문도 함께 검토해 주세요.</p>}
            {fields.map(({ label, value, max, kind }, i) => (
              <label className={a.field} key={label}>
                <span>{label}{original[i].value !== value && <small>수정됨</small>}</span>
                {kind === 'status' ?
                  <select value={value} onChange={e => edit(i, e.target.value)}>
                    <option>확인 필요</option>
                    <option>운영 확인 완료</option>
                  </select> : max > 80 ?
                  <textarea maxLength={max} rows={Math.min(6, 2 + Math.floor(value.length / 35))}
                    value={value} onChange={e => edit(i, e.target.value)} /> :
                  <input type={kind === 'time' ? 'time' : 'text'} maxLength={max}
                    inputMode={kind === 'number' ? 'numeric' : undefined}
                    value={value} onChange={e => edit(i, e.target.value)} />}
                {kind === 'resolution' && notice?.status === '확인 필요' && <small>확인 필요 상태에서는 공개되지 않습니다.</small>}
                {kind === 'range' && <small>시작 ~ 종료 (예시 09:00 ~ 10:00)</small>}
                {kind === 'hours' && <small>24시간 또는 10:00 ~ 19:00 형식</small>}
                {id === 'stay' && label.includes('문의') && <small>{'{office}'} 위치에 사무실 내선번호가 표시돼요.</small>}
              </label>
            ))}
          </div>
        </div>
        <div className={s.footer}>
          <p role="status" className={issue ? a.error : undefined}>{issue || '변경안에 담은 뒤 검토에서 최종 저장하세요.'}</p>
          <button className={a.secondary} onClick={cancel}>편집 취소</button>
          <button className={a.primary} disabled={!!issue || !dirty} onClick={() => apply(copy)}>
            <Check aria-hidden />변경안에 담기
          </button>
        </div>
      </div>
    </dialog>
  )
}

export function GuideEditor({ guide, saved, onChange }: Props) {
  const [id, setId] = useState('schedule')
  const [editing, setEditing] = useState(false)
  const detail = useRef<HTMLElement>(null)
  const home = useRef<HTMLElement>(null)
  const section = guideFields(guide, id)
  const previous = guideFields(saved, id)
  const dirty = section.some((field, i) => field.value !== previous[i].value)

  function select(next: string) {
    setId(next)
    detail.current?.focus({ preventScroll: true })
    if (matchMedia('(max-width: 760px)').matches) detail.current?.scrollIntoView({ block: 'start' })
  }

  function resetSection() {
    const next = structuredClone(guide)
    guideFields(next, id).forEach((field, i) => field.set(previous[i].value))
    onChange(next)
  }

  return (
    <div className={s.editor}>
      <section ref={home} className={s.panel} aria-label="모바일 안내 화면">
        <div className={s.bar}><h2><Smartphone aria-hidden />모바일 화면</h2><span>항목 선택</span></div>
        <div data-guide className={`${g.guide} ${s.home}`}>
          <GuideHome guide={guide} onSelect={select} selected={id} />
        </div>
      </section>
      <section ref={detail} className={s.panel} tabIndex={-1} aria-label="선택한 안내">
        <div className={s.bar}>
          <h2><Eye aria-hidden />{dirty ? '변경안 미리보기' : '상세 미리보기'}</h2>
          <button className={a.primary} onClick={() => setEditing(true)}>
            <Pencil aria-hidden />내용 편집
          </button>
        </div>
        <Detail id={id} guide={guide} />
        <div className={s.note}>
          {id === 'internet' ? '객실 안내문 위치나 문의 방법을 수정할 수 있어요.' :
            guide.topics.find(t => t.id === id)?.notice ? '운영 기준을 확인하기 전에는 확인 필요 상태를 유지하세요.' :
            dirty ? '아직 저장되지 않았어요. 변경 검토에서 저장할 수 있어요.' :
            '내용 편집을 누르면 입력한 내용이 미리보기에 바로 표시돼요.'}
          {dirty && <button className={a.secondary} onClick={resetSection}>이 항목 변경 취소</button>}
          <button className={s.back} onClick={() => home.current?.scrollIntoView()}>항목 선택으로 돌아가기</button>
        </div>
      </section>
      {editing && <EditDialog guide={guide} id={id} cancel={() => setEditing(false)}
        apply={value => { onChange(value); setEditing(false) }} />}
    </div>
  )
}
