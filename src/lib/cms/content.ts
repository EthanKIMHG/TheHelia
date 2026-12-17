import { guideDefaults } from './guide'
import type { Locale } from '@/components/header/types'
import { facilities, prestigeMeals, prestigeTransfer, vvipMeals } from './facilities'
import { FAQ_ITEMS } from '@/components/stories/faq-data'
import { FOOTER_CONTENT } from '@/components/footer/footer-data'

export const topics = [
  { id: 'care', ko: '입실과 가족 방문', en: 'Admission & visiting', items: [0, 1, 3, 11, 14] },
  { id: 'baby', ko: '아기 돌봄과 수유', en: 'Baby care & feeding', items: [12, 13, 15, 19] },
  { id: 'stay', ko: '준비물과 생활', en: 'Preparing for your stay', items: [4, 5, 6, 9, 16, 17, 18, 20] },
  { id: 'booking', ko: '예약과 결제', en: 'Booking & payment', items: [2, 7, 8, 10] },
]
export const roomTypes = ['VIP', 'VVIP', 'PRESTIGE'] as const
export const spaTypes = ['PRESTIGE', 'VIP', 'A', 'B', 'C'] as const
export const roomImages = ['/img/headerpreview/vip.webp', '/img/retreat/room/vvip_livingroom2.webp', '/img/retreat/room/prestige_livingroom3.webp']
export const periods = ['1주', '9박 10일', '2주', '3주']
export const spaPeriods = ['정상가', '패키지', '산전 예약']
export const destinations = {
  '': '버튼 없음',
  '/reservation': '상담 예약',
  '/reservation/price': '이용 요금',
  '/service/dining': '식단 사진',
  '/service/baby-spa': '베이비 스파',
  '/stories/faq': '자주 묻는 질문',
  '/the-helia/location': '오시는 길',
}
export const originalMap = { name: '더헬리아 산후조리원', lat: '37.275258840774896', lng: '126.95109607716499' }

export function newNotice(id: string) {
  return {
    id, enabled: false, title: '', body: '', start: '', end: '', startTime:'00:00', endTime:'23:59',
    destination: '', button: '', image:'', imageName:'', imageAlt:'', file:'', fileName:'',
  }
}

function languageDefaults(locale: Locale) {
  const isKo = locale === 'ko'
  const { weekday, weekend } = FOOTER_CONTENT[locale].consultation
  const promotions = isKo
    ? [
        "당일 할인 이벤트: 20만원 할인 (매월 선착순 한정)",
        "재방문 감사 할인: 10만원 할인",
        "SPA: 산전 2회 + 산후 2회 (총 4회/60분)",
        "Prestige & VVIP: 메델라 유축기 2주 무상 대여 (2주 이상 예약시)",
      ]
    : [
        "Same-Day Reservation Benefit: ₩200,000 discount (Limited availability each month)",
        "Returning Guest Benefit: ₩100,000 discount",
        "SPA Benefit: 2 prenatal + 2 postnatal spa sessions (4 sessions total, 60 minutes each)",
        "Prestige & VVIP Benefit: Complimentary 2-week rental of a Medela breast pump (for reservations of 2 weeks or longer)",
      ]

  const notes = isKo
    ? [
        "식사 (1일 3식) 및 간식 (1일 3회) 제공",
        "보호자 식사: 20,000원 / 1식",
        "쌍둥이 추가 비용: 90만원 / 1주",
        "BABY SPA 추가: 15만원 / HEAD SPA 추가: 10만원",
        "포함: 신생아/산모 케어, 청소/세탁, 교육 프로그램",
        "입실 기간에 따라 금액 및 서비스가 변동될 수 있습니다.",
      ]
    : [
        "Meals (3/day) & Snacks (3/day) included",
        "Partner Meal: 20,000 KRW / meal",
        "Twin Surcharge: 900,000 KRW / week",
        "Add-ons: Baby Spa 150k / Head Spa 100k",
        "Includes: Care, Cleaning, Laundry, Education",
        "Rates/Services may vary by stay duration.",
      ]

  const koFeatures = [
    "신생아 케어 3.5 : 1\n산모 헤드스파 1회\n보호자 식사 (입실 당일 점심 1회)\n베이비 스파 1회\n가슴 마사지 (입실 기간 무제한)\n퇴실 후 유축기 할인 대여",
    `신생아 케어 3.5 : 1\n산모 헤드스파 1회 + 보호자 1회\n${vvipMeals.ko}\n베이비 스파 1회\n가슴 마사지 (입실 기간 무제한)\n퇴실 후 유축기 무상 대여`,
    `신생아 케어 2 : 1 (단독 신생아실)\n산모 헤드스파 2회 + 보호자 1회\n${prestigeMeals.ko}\n베이비 스파 2회\n가슴 관리 (입실 기간 무제한 + 퇴실 후 3회)\n${prestigeTransfer.ko}\n퇴실 후 유축기 무상 대여`
]
  const enFeatures = [
    "Baby Care 3.5 : 1\nMother Head Spa 1x\nPartner Meal (Check-in Lunch 1x)\nBaby Spa 1x\nBreast Care (Unlimited)\nPump Rental Discount",
    `Baby Care 3.5 : 1\nMother Head Spa 1x + Partner 1x\n${vvipMeals.en}\nBaby Spa 1x\nBreast Care (Unlimited)\nFree Pump Rental`,
    `Baby Care 2 : 1 (Private Room)\nMother Head Spa 2x + Partner 1x\n${prestigeMeals.en}\nBaby Spa 2x\nBreast Care (Unlimited + 3x After)\n${prestigeTransfer.en}\nFree Pump Rental`
]
  return {
    hero: isKo ? '엄마와 아기가 함께하는, 가장 평온한 시작' : 'A peaceful start for you and your baby',
    reservation: isKo ? '방문 상담은 사전 예약제로 진행됩니다' : 'Consultations Are By Appointment Only',
    description: isKo ? '네이버 플레이스를 통해 투어 상담 예약을 해주세요. 관련 문의는 전화 또는 카카오톡으로 남겨주세요.' :
      'Reach out by phone or KakaoTalk—our concierge team gets back to you promptly with available slots.',
    preparation: isKo ? '방문 시 산모수첩을 꼭 지참해 주세요.\n방문 예정일의 객실 운영 상황에 따라 객실 투어가 제한될 수 있습니다.\n모든 객실이 만실인 경우에는 객실 투어가 어려우며, 공용 시설 투어만 진행 가능한 점 양해 부탁드립니다.' :
      'Please bring your maternity record book (Maternal Health Record) when visiting\nRoom tours are subject to room availability on the day of your visit.\nIf all rooms are fully occupied, only a tour of the common facilities will be available.',
    visit: isKo ? '5층 입구에서 소독 및 위생복 착용 후 조리원 시설 내부 투어 및 상담을 진행합니다.' :
      'After sanitizing and putting on protective clothing at the 5th-floor entrance, you will tour the center and have a consultation.',
    address: isKo ? '경기도 수원시 권선구 금곡로197번길 18-39' : '18-39 Geumgok-ro 197beon-gil, Gwonseon-gu, Suwon, Gyeonggi-do, Korea',
    building: isKo ? 'MS메디컬스퀘어 5·6층' : 'MS Medical Square, 5F & 6F',
    arrival: isKo ? '건물에 도착하면 5층 외부 입구의 벨을 눌러주세요. 상담실로 안내해드립니다.' :
      'Please ring the bell outside the fifth-floor entrance. We’ll guide you to the consultation room.',
    parking: isKo ? 'MS메디컬스퀘어 지하 1·2층 주차장을 이용해 주세요. 방문 고객에게는 주차권을 드립니다.\n치즈 아동복 매장 옆 주차장 입구를 통해 진입하시면 편리합니다.' :
      'Please use the B1 or B2 parking garage at MS Medical Square. Parking validation is available for visitors.\nEnter through the parking entrance next to the Cheese Kids Clothing Store.',
    bus: isKo ? '13-1, 64-2, 200번 버스를 타고 금곡동 주민센터 정류장에서 내리면 걸어서 약 5분 거리입니다.' :
      'Take bus 13-1, 64-2 or 200 to Geumgok-dong Community Center. The building is about a five-minute walk from the stop.',
    weekdayNote: weekday.note!.replace(/^(점심시간|Lunch) 12:00 - 13:00 /, ''),
    weekendNote: weekend.note!,
    packageLabel: '(-10%)',
    preLabel: isKo ? '(-10% 추가)' : '(-10% Add)',
    promotions: promotions.join('\n'),
    notes: notes.join('\n'),
    features: isKo ? koFeatures : enFeatures,
    faqTitles: Object.fromEntries(topics.map(topic => [topic.id, topic[locale]])),
    faq: topics.flatMap(group => group.items.map(i => ({
      id: String(i), group: group.id, question: FAQ_ITEMS[i].question[locale],
      answer: FAQ_ITEMS[i].answer[locale],
    }))),
    notices: [newNotice('original')],
  }
}

const { phone, email, instagram } = FOOTER_CONTENT.ko.contact
export const defaults = {
  guide: guideDefaults,
  facilities,
  rooms: [['415','515','550','880'], ['490','605','650','1040'], ['715','885','950','1520']],
  spa: [['320','288','267'], ['300','270','243'], ['250','225','198'], ['195','175','158'], ['140','126','']],
  contact: {
    phone, email, instagram, kakao: 'THEHELIA', booking: 'https://booking.naver.com/booking/6/bizes/1021790',
    lunch: '12:00 - 13:00', weekday: '10:00 - 19:00', weekend: '10:00 - 19:00', phoneWeekday: '09:00 - 18:00', phoneWeekend: '10:00 - 16:00',
    ...originalMap,
  },
  ko: languageDefaults('ko'), en: languageDefaults('en'),
}

export type Content = typeof defaults
export type Copy = Content['ko']
export type Notice = Copy['notices'][number]
export type Snapshot = { version: string, data: Content }
export const lines = (s: string) => s.split('\n').map(v => v.trim()).filter(Boolean)
export const koreaMinute = () => new Date(Date.now()+9*3600000).toISOString().slice(0,16)
export const koreaDay = () => koreaMinute().slice(0,10)
export function noticeActive(n: Notice, now = koreaMinute()) {
  return n.enabled && (!n.start || n.start+'T'+n.startTime <= now) && (!n.end || n.end+'T'+n.endTime >= now)
}

export function publicContent(data: Content, locale: Locale) {
  const { rooms, spa, contact } = data
  const copy = data[locale]
  const now = koreaMinute()
  const notices = copy.notices.filter(item => noticeActive(item, now))
  const weekdayNote = [contact.lunch && (locale==='ko' ? '점심시간 ' : 'Lunch ') + contact.lunch, copy.weekdayNote].filter(Boolean).join(' ')
  const phone = locale === 'en' ? contact.phone.replace(/^0/, '+82-') : contact.phone
  const hours = (value:string) => locale === 'en' && value === '휴무' ? 'Closed' : value
  const faq = copy.faq.map(item => ({
    ...item, answer: item.answer.replaceAll('{phone}', phone).replaceAll('{kakao}', () => contact.kakao),
  }))
  return {
    rooms,
    spa: spa.map(([, packagePrice, prenatalPrice]) => ({ packagePrice, prenatalPrice })),
    contact: {
      ...contact, phone,
      weekday: hours(contact.weekday), weekend: hours(contact.weekend),
      phoneWeekday: hours(contact.phoneWeekday), phoneWeekend: hours(contact.phoneWeekend),
    },
    copy: { ...copy, weekdayNote, faq, notices },
  }
}
export type PublicContent = ReturnType<typeof publicContent>
