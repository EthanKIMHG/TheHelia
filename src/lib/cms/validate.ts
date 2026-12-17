import { validateGuide } from './guide'
import { fileId, imageId } from './attachments'
import { suiteIds } from './facilities'
import { defaults, topics, destinations, type Content } from './content'

// Reject missing or unexpected fields, including malformed nested lists, before publishing.
function hasShape(value: unknown, sample: unknown, key = ''): boolean {
  if (typeof sample === 'string') return typeof value === 'string' && value.length <= 4000
  if (typeof sample === 'boolean') return typeof value === 'boolean'
  if (Array.isArray(sample)) {
    if (!Array.isArray(value)) return false
    if (key === 'notices') return value.every(item => hasShape(item, sample[0]))
    if (key === 'faq') return value.length >= 1 && value.length <= 80 && value.every(item => hasShape(item, sample[0]))
    return value.length === sample.length && value.every((item, i) => hasShape(item, sample[i]))
  }
  if (!sample || typeof sample !== 'object' || !value || typeof value !== 'object' || Array.isArray(value)) return false
  return Object.keys(sample).length === Object.keys(value).length && Object.entries(sample).every(([k,v]) =>
    Object.hasOwn(value, k) && hasShape((value as Record<string,unknown>)[k], v, k))
}

function validDate(day: string) {
  if (!day) return true
  const date = new Date(day)
  return /^\d{4}-\d\d-\d\d$/.test(day) && Number.isFinite(date.getTime()) && date.toISOString().startsWith(day)
}

const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
export const validHours = (s:string) => {
  const [start,end,...rest] = s.split(' - ')
  return !rest.length && time.test(start) && time.test(end) && start<end
}
export function validate(data: Content, preview=false): string {
  if (!hasShape(data, defaults)) return '입력 형식이나 항목 수를 확인해 주세요. 항목당 최대 4,000자입니다.'
  const guideIssue = validateGuide(data.guide)
  if (guideIssue) return guideIssue
  const price = (v: string) => /^[1-9]\d{0,4}$/.test(v)
  if (!data.rooms.flat().every(price) || data.spa.some(row => row.some((v,i) => !(i === 2 && !v) && !price(v))))
    return '요금은 만원 단위로 1부터 99999까지 숫자만 입력해 주세요.'
  const c = data.contact
  const { lunch, ...required } = c
  if (![c.weekday,c.weekend,c.phoneWeekday,c.phoneWeekend].every(v=>v==='휴무' || validHours(v)) || (lunch && !validHours(lunch)))
    return '상담 및 점심 종료 시간은 시작 시간보다 늦어야 합니다.'
  if (Object.values(required).some(v => !v.trim() || v.length > 250)) return '기본 정보에 비어 있거나 너무 긴 항목이 있어요.'
  if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(c.phone)) return '국내 전화번호를 확인해 주세요. 예) 010-1234-5678'
  if (!/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(c.email)) return '이메일 주소를 확인해 주세요.'
  if (!/^@[\w.]{1,30}$/.test(c.instagram)) return '인스타그램은 @계정 형식으로 입력해 주세요.'
  if (!/^https:\/\/booking\.naver\.com\/[^\s]+$/.test(c.booking)) return '네이버 예약 주소는 https://booking.naver.com/ 으로 시작해야 합니다.'
  if (!/^-?\d+(\.\d+)?$/.test(c.lat) || !/^-?\d+(\.\d+)?$/.test(c.lng) || Math.abs(+c.lat)>90 || Math.abs(+c.lng)>180)
    return '지도 위도와 경도를 확인해 주세요.'
  for (const lang of ['ko','en'] as const) {
    const {notices, faq, faqTitles, features, promotions, packageLabel, preLabel, weekdayNote, weekendNote, ...fields} = data[lang]
    const prefix = lang === 'ko' ? '한국어 · ' : 'English · '
    for (const suite of suiteIds) {
      const invalid = data.facilities[lang][suite].findIndex(group => !group.title.trim() || !group.items.trim())
      if (invalid >= 0) return prefix + suite.toUpperCase() + ' 객실 ' + (invalid + 1) + '번째 열의 제목과 목록을 입력해 주세요.'
    }
    if (Object.values(fields).some(v => !v.trim()) || features.some(v => !v.trim())) return prefix + '문구, 방문 안내, 객실 혜택을 모두 입력해 주세요.'
    if (fields.hero.length > 80) return prefix + '홈 첫 문장은 80자까지 입력해 주세요.'
    if (Object.values(faqTitles).some(title => !title.trim() || title.length > 80))
      return prefix + 'FAQ 주제명은 1~80자로 입력해 주세요.'
    if (!faq.length || new Set(faq.map(q => q.id)).size !== faq.length ||
      faq.some(q => !q.id || !topics.some(t=>t.id===q.group) || !q.question.trim() || !q.answer.trim()))
      return prefix + '자주 묻는 질문의 주제, 질문과 답변을 확인해 주세요.'
    if (new Set(notices.map(n => n.id)).size !== notices.length || notices.some(n => !/^[a-zA-Z0-9_-]{1,64}$/.test(n.id)))
      return prefix + '팝업 식별자가 잘못되었거나 중복됩니다.'
    for (const [index, n] of notices.entries()) {
      const label = prefix + '팝업 ' + (index + 1) + ' · '
      if (n.title.length > 100 || n.button.length > 40) return label + '공지 제목은 100자, 버튼은 40자까지 입력해 주세요.'
      if (!validDate(n.start) || !validDate(n.end) || !time.test(n.startTime) || !time.test(n.endTime) ||
          (n.start && n.end && n.start+n.startTime > n.end+n.endTime))
        return label + '팝업 게시 기간을 확인해 주세요.'
      if ((n.image && !imageId.test(n.image) && !(preview && n.image.startsWith('blob:'))) ||
          (n.file && !fileId.test(n.file) && !(preview && n.file.startsWith('blob:'))) ||
          (!!n.image !== !!n.imageName) || (!!n.file !== !!n.fileName) ||
          (n.file && !/^[^\/\\\x00-\x1f]{1,180}\.(pdf|txt)$/i.test(n.fileName)) ||
          (n.file && !n.file.startsWith('blob:') && !n.fileName.toLowerCase().endsWith(n.file.slice(-4))))
        return label+'공지 이미지와 첨부 파일을 확인해 주세요.'
      if (n.enabled && !n.image && (!n.title.trim() || (!n.body.trim() && !n.file)))
        return label + '팝업 이미지를 선택하거나 제목과 함께 내용 또는 문서를 등록해 주세요.'
      if (!Object.hasOwn(destinations,n.destination) || (n.enabled && n.destination && !n.button.trim()))
        return label + '연결 페이지와 버튼 문구를 확인해 주세요.'
    }
  }
  return ''
}
