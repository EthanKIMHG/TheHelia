import { guideFields, guideSections, guideTitle } from '@/lib/cms/guide'
import { suiteIds } from '@/lib/cms/facilities'
import { periods, roomTypes, spaPeriods, spaTypes, topics, destinations, type Content, type Copy, type Notice, newNotice } from '@/lib/cms/content'

export const contactLabels = {
  lunch:'평일 방문 점심시간', phone:'대표 전화', email:'이메일', kakao:'카카오톡 ID', instagram:'인스타그램', booking:'네이버 예약 URL',
  phoneWeekday:'평일 전화 상담', phoneWeekend:'주말·공휴일 전화 상담', weekday:'평일 방문 상담', weekend:'주말·공휴일 방문 상담',
  name:'지도 검색명', lat:'위도', lng:'경도',
}
export const copyLabels = {
  hero:'홈 첫 화면 소개 문구', reservation:'예약 안내 제목', description:'예약 안내 본문', preparation:'상담 준비물과 유의 사항',
  visit:'방문 상담 절차', address:'도로명 주소', building:'건물명과 층수', parking:'주차 및 이동', bus:'대중교통',
  arrival:'도착 후 안내', weekdayNote:'평일 방문 참고 사항', weekendNote:'주말·공휴일 방문 참고 사항',
  promotions:'프로모션 및 할인', notes:'추가 요금과 이용 안내', packageLabel:'패키지 할인 표시', preLabel:'산전 예약 할인 표시',
}
const noticeLabels = {
  startTime:'시작 시간', endTime:'종료 시간', image:'공지 이미지', file:'첨부 파일', imageAlt:'이미지 설명',
  imageName:'이미지 이름', fileName:'첨부 파일 이름',
  enabled:'홈 팝업 게시', title:'공지 제목', body:'공지 내용', start:'시작일', end:'종료일', destination:'연결 페이지', button:'버튼 문구',
}

export function noticeName(item: Notice) {
  return item.title.trim() || item.imageName || item.fileName || '제목 없는 팝업'
}

export function changes(prev: Content, next: Content) {
  const rows: { label:string, before:string, after:string }[] = []
  function add(label: string, before: string, after: string) {
    if (before !== after) rows.push({ label, before, after })
  }
  function fields<T extends object>(labels: Record<keyof T,string>, a:T, b:T, prefix='') {
    for (const key of Object.keys(labels) as (keyof T)[]) {
      const show = (v:unknown) => typeof v === 'boolean' ? v ? '게시' : '중지' : String(v)
      add(prefix + labels[key], show(a[key]), show(b[key]))
    }
  }
  next.rooms.forEach((r,i) => r.forEach((v,j) => add(roomTypes[i]+' · '+periods[j]+' (만원)',prev.rooms[i][j],v)))
  next.spa.forEach((r,i) => r.forEach((v,j) => add(spaTypes[i]+' Course · '+spaPeriods[j]+' (만원)',prev.spa[i][j],v)))
  fields(contactLabels,prev.contact,next.contact)
  for (const lang of ['ko','en'] as const) {
    const a = prev[lang], b = next[lang], prefix = lang.toUpperCase()+' · '
    fields<Omit<Copy,'notices'|'features'|'faq'|'faqTitles'>>(copyLabels,a,b,prefix)
    for (const suite of suiteIds) {
      next.facilities[lang][suite].forEach((group, i) => {
        const old = prev.facilities[lang][suite][i]
        fields({ title:'제목', items:'목록' }, old, group, prefix + suite.toUpperCase() + ' · ' + old.title + ' · ')
      })
    }
    a.notices.forEach((item, i) => {
      if (!b.notices.some(n => n.id === item.id)) add(prefix+'팝업 '+(i+1)+' 삭제', noticeName(item), '')
    })
    b.notices.forEach((item, i) => {
      const label = prefix+'팝업 '+(i+1)+' · '
      const before = a.notices.findIndex(n => n.id === item.id)
      const old = a.notices[before] ?? newNotice(item.id)
      if (before < 0) add(label+'추가', '', noticeName(item))
      else add(label+noticeName(item)+' 순서', String(before+1), String(i+1))
      for (const key of Object.keys(noticeLabels) as (keyof typeof noticeLabels)[]) {
        if (key==='imageName'||key==='fileName') continue
        if (key==='image'||key==='file') {
          const name = key==='image'?'imageName':'fileName'
          const replaced = old[key] !== item[key] && old[name]===item[name]
          add(label+noticeLabels[key],old[name],item[name]+(replaced?' (교체)':''))
        } else {
          const format = (v:string|boolean) => key==='destination' ? destinations[v as keyof typeof destinations]
            : typeof v==='boolean' ? v?'게시':'중지' : v
          add(label+noticeLabels[key],format(old[key]),format(item[key]))
        }
      }
    })
    b.features.forEach((v,i) => add(prefix+roomTypes[i]+' 혜택',a.features[i],v))
    for (const { id } of topics) {
      add(prefix+'FAQ 주제명', a.faqTitles[id], b.faqTitles[id])
    }
    const describe = (q: Copy['faq'][number] | undefined, copy: Copy) =>
      q ? [copy.faqTitles[q.group], q.question, q.answer].join('\n') : ''
    const ids = new Set([...a.faq,...b.faq].map(q=>q.id))
    for (const id of ids) {
      const old = a.faq.find(q=>q.id===id), item = b.faq.find(q=>q.id===id)
      if (old && item && old.group === item.group && old.question === item.question && old.answer === item.answer) continue
      rows.push({
        label: prefix+'FAQ '+(!item ? '삭제' : !old ? '추가' : '수정'),
        before: describe(old, a),
        after: describe(item, b),
      })
    }
  }
  for (const id of guideSections) {
    const before = guideFields(prev.guide, id)
    guideFields(next.guide, id).forEach((field, i) => {
      add('이용·시설 안내 · ' + guideTitle(prev.guide, id) + ' · ' + field.label, before[i].value, field.value)
    })
  }
  return rows
}
