// Times from the Korean guest FAQ (src/components/stories/faq-data.ts).
const schedule = [
  ['식사', '08:30', '12:30', '17:30'],
  ['간식', '10:00', '15:00', '19:30'],
  ['모자동실', '09:00 ~ 10:00', '18:30 ~ 20:00'],
]

const extensions = [
  ['신생아실 Ⅰ', '24시간', '402'],
  ['신생아실 Ⅱ', '24시간', '403'],
  ['사무실', '10:00 ~ 19:00', '400'],
  ['상담실', '10:00 ~ 19:00', '401'],
  ['스파실', '10:00 ~ 17:00', '404'],
]

export const groups = ['생활 안내', '아기 돌봄', '시설 이용'] as const

const topics = [
  {
    id: 'meals', title: '식사와 간식', group: '생활 안내',
    hint: '객실 문 앞 테이블에서 받아요',
    lines: [
      '식사와 간식은 문 앞 테이블에 놓아드려요. 빈 식기도 문 앞 테이블에 올려주세요.',
      '음식은 가급적 바로 드세요. 식중독 예방을 위해 다음 식사를 드릴 때 이전 식사는 수거해요.',
      '쾌적한 환경을 위해 외부 음식 반입은 금지돼요.',
      '음주와 흡연은 금지돼요. 적발 시 퇴실 조치됩니다.',
    ],
  },
  {
    id: 'together', title: '모자동실', group: '아기 돌봄',
    hint: '오전과 저녁, 하루 두 번 함께해요',
    lines: [
      '모자동실 시간에는 신생아실을 청소하고 소독해요. 이 시간에는 외출을 삼가 주세요.',
      '시작 시간에 맞춰 산모님 방으로 아기를 데려다드려요. 아기와 충분한 시간을 보내신 뒤 신생아실로 데려다주세요.',
      '객실에 있는 아기 린넨이 더 필요하면 신생아실에서 받아 가세요.',
      '퇴실 당일에는 오전 모자동실을 진행하지 않아요.',
    ],
  },
  {
    id: 'stay', title: '입실과 퇴실', group: '생활 안내',
    hint: '입실 11:00 이후 · 퇴실 10:00 이전',
    lines: [
      '퇴실 당일 오전 모자동실은 없어요.',
      '퇴실 당일 오전 8시까지 배냇저고리, 속싸개, 겉싸개, 카시트 등 아기에게 필요한 용품을 신생아실에 전달해 주세요.',
      '객실 비품 훼손이나 외부 반출이 없도록 퇴실 전에 확인해 주세요.',
    ],
    notice: {
      status: '확인 필요',
      resolution: '',
      title: '퇴실 지연 요금',
      text: '퇴실 시간과 적용 요금은 사무실(내선 {office})에 확인해 주세요.',
      guide: '퇴실 지연 시 시간당 5만 원',
      source: '약관 제5조',
      terms: '퇴실 시간 연장 시 6시간 이내는 1일 요금의 50%, 6시간 이후는 100%',
    },
  },
  {
    id: 'laundry', title: '청소와 세탁', group: '생활 안내',
    hint: '일요일은 청소와 세탁을 쉬어요',
    lines: [
      '세탁물은 오전 9시까지 문 앞에 놓아주세요. 오전 9시에 수거해 오후 7시까지 객실 앞으로 가져다드려요. 늦게 내놓으면 당일 세탁이 어려워요.',
      '객실 청소와 세탁은 10:00 ~ 12:30, 13:30 ~ 17:00에 순서대로 진행해요.',
    ],
    more: [
      {
        title: '세탁망과 바구니 구분',
        lines: [
          '산모님 개인 세탁물은 세탁망에 넣어주세요. 조리원 제공품(수건, 산모복, 보호자 생활복, 아기용품 등)은 세탁 바구니에 넣어주세요.',
        ],
      },
      {
        title: '세탁할 수 없는 물품과 주의사항',
        lines: [
          '개인적으로 가져오신 아기 용품(거즈 손수건, 모자 등)은 세탁할 수 없어요. 세탁망에 들어가면 어른 세탁물과 섞이니 주의해 주세요.',
          '산모님과 아기의 면역력을 고려해 보호자 개인 물품은 세탁할 수 없어요.',
          '세탁·탈수·건조 과정에서 옷감이 손상될 수 있어요. 조리원은 세탁 중 발생한 옷감 손상에 책임지지 않습니다.',
        ],
      },
      {
        title: '수건·산모복·보호자 생활복 받기',
        lines: [
          '객실 청소 때 수건과 산모복을 드려요. 보호자 생활복은 청소 담당자, 사무실 또는 신생아실에 요청해 주세요.',
        ],
      },
    ],
  },
  {
    id: 'partner', title: '보호자 식사 신청', group: '생활 안내',
    hint: '입실 당일 점심 1회 무료',
    lines: [
      '입실 당일 보호자 점심 1회는 무료예요. 다른 날로 바꿀 수 없어요. 추가 식사는 한 끼에 2만 원이에요.',
      '식사를 원하는 날의 전날 오후 6시까지 신청서를 작성해 신생아실 입구 모유 테이블에 올려주세요.',
      '토요일 점심 특식은 그 주 수요일 오후 6시까지 신청서를 작성해 신생아실 앞 모유 테이블에 올려주세요.',
    ],
    notice: {
      status: '확인 필요',
      resolution: '',
      title: '객실별 보호자 식사 횟수',
      text: '객실에 포함된 식사 횟수와 추가 요금이 발생하는 시점을 사무실에 확인해 주세요.',
      guide: '입실 당일 점심 1회만 무료',
      source: '이용 요금 안내',
      terms: '객실별로 포함된 보호자 식사 횟수가 달라요.',
    },
  },
  {
    id: 'outings', title: '외출과 예방접종', group: '생활 안내',
    hint: '진료가 예정되어 있나요?',
    lines: [
      '외출 전날까지 외출증을 작성해 신생아실 앞 모유 테이블에 올려주세요.',
      '조리원 이용 안내에 따라 입실 중에는 BCG 예방접종을 할 수 없어요. 퇴실 후 접종해 주세요.',
      '산후조리를 위해 불필요한 외출은 삼가 주세요. 외출로 감염 문제가 발생하면 조리원은 피해에 책임지지 않습니다.',
    ],
    notice: {
      status: '확인 필요',
      resolution: '',
      title: '병원 진료를 위한 외출',
      text: '진료 외출이 필요하면 사무실에 먼저 가능 여부와 절차를 확인해 주세요.',
      guide: '병원 진료에 한해 외출 가능',
      source: '약관 제13조',
      terms: '산모와 신생아의 외출 금지',
    },
  },
  {
    id: 'rounds', title: '소아과 회진', group: '아기 돌봄',
    hint: '매주 수요일과 토요일 오전 8시',
    lines: [
      '매주 수요일과 토요일 오전 8시, 주 2회 모든 신생아를 대상으로 회진해요. 별도 신청은 필요 없어요.',
      '아기에 대해 궁금한 점은 소아과 상담 신청서에 적어 회진 하루 전날까지 신생아실 입구 모유 테이블에 올려주세요.',
      '신청 내용에 대한 답변은 신생아실에서 개별 전화로 안내해 드려요.',
    ],
  },
  {
    id: 'milk', title: '모유수유와 유축', group: '아기 돌봄',
    hint: '각 층 공용공간에 깔때기와 젖병이 있어요',
    lines: [
      '각 층 공용공간 테이블에 세척과 소독을 마친 깔때기와 젖병이 있어요. 유축할 때 사용하시고, 없으면 신생아실로 연락해 주세요.',
      '유축한 모유를 담은 젖병에 방 번호, 이름, 날짜, 유축 완료 시간, 모유량을 적어주세요.',
      '모유를 담은 젖병과 사용한 깔때기는 신생아실 입구 앞 테이블에 올려주세요.',
    ],
  },
  {
    id: 'program', title: '교육과 촬영', group: '아기 돌봄',
    hint: '교육은 6층 멀티룸에서 진행해요',
    lines: [
      '각 층 공용공간의 프로그램 일정표에서 날짜와 시간을 확인하고 6층 멀티룸으로 와주세요. 교육 일정은 강사 사정에 따라 바뀔 수 있어요.',
    ],
    more: [
      {
        title: '스튜디오 촬영과 손발 조형',
        lines: [
          '스튜디오 촬영과 손발 조형(유료)은 6층 공용공간에서 순서대로 진행해요. 5층 공용공간의 브로셔를 참고해 주세요.',
          '스튜디오 촬영은 퇴실일에 가까운 월요일 오전 11시 ~ 낮 12시에 진행해요.',
        ],
      },
      {
        title: '베이비 스파',
        lines: [
          '베이비 스파는 아기의 제대가 탈락한 뒤에 가능해요. 신생아실에서 개별 안내해 드려요.',
        ],
      },
    ],
  },
  {
    id: 'camera', title: '젤리캠', group: '아기 돌봄',
    hint: '아기가 신생아실로 옮긴 뒤에 볼 수 있어요',
    lines: [
      '사전관찰실에서 로타바이러스와 RSV 바이러스 검사를 마치고 신생아실로 이동한 뒤부터 24시간 시청할 수 있어요.',
      '산모님 외에 가족 5명까지 이용할 수 있어요. 가족 등록은 유료예요. 자세한 사용법은 안내 책자 마지막 페이지를 참고해 주세요.',
    ],
  },
  {
    id: 'parking', title: '주차와 지문 등록', group: '시설 이용',
    hint: '5층 입구에서 등록해요',
    lines: [
      '5층 입구 주차 등록 전용 단말기에서 쿠폰을 적용하면 무료 주차가 가능해요. 출차할 때마다 적용해 주세요.',
      '보호자 지문은 입실 순서에 따라 순차적으로 등록해요. 등록 후에는 자유롭게 출입할 수 있어요.',
    ],
  },
  {
    id: 'parcels', title: '택배 수령', group: '시설 이용',
    hint: '5층 입구에서 받아요',
    lines: [
      '신선식품과 꽃바구니를 제외한 물품을 받을 수 있어요.',
      '수취인에 성함과 객실 번호를 꼭 적고, 배송지는 더헬리아산후조리원 5층으로 적어주세요.',
      '조리원은 물품의 변질, 파손, 분실에 책임지지 않습니다.',
    ],
  },
  {
    id: 'internet', title: '객실 와이파이', group: '시설 이용',
    hint: '객실에 비치된 안내문을 확인해 주세요',
    lines: ['와이파이 접속 정보는 객실 안내문을 확인해 주세요. 안내문이 보이지 않으면 사무실로 문의해 주세요.'],
  },
]

export const guideDefaults = {
  heading: '이용·시설 안내',
  scheduleTitle: '하루 일정',
  scheduleNote: '퇴실 당일에는 오전 모자동실이 없어요.',
  phoneTitle: '객실 내선번호',
  phoneNote: '객실 전화에서 아래 번호를 눌러 주세요.',
  schedule,
  extensions,
  topics,
}

export type GuideContent = typeof guideDefaults

// The editor, change review and server validation share the same field list.
// Setters are only used on a private clone of the selected draft.
type GuideField = {
  label: string
  value: string
  set: (value: string) => void
  max: number
  kind?: 'time' | 'range' | 'hours' | 'number' | 'status' | 'resolution'
}

export const guideSections = ['schedule', 'phone', ...topics.map(t => t.id)]

export function guideTitle(data: GuideContent, id: string): string {
  if (id === 'schedule') return data.scheduleTitle
  if (id === 'phone') return data.phoneTitle
  return data.topics.find(topic => topic.id === id)!.title
}

export function guideFields(data: GuideContent, id: string): GuideField[] {
  const fields: GuideField[] = []
  function add(label: string, value: string, set: GuideField['set'], max = 600, kind?: GuideField['kind']) {
    fields.push({ label, value, set, max, kind })
  }
  if (id === 'schedule') {
    add('페이지 제목', data.heading, v => data.heading = v, 24)
    add('일정 제목', data.scheduleTitle, v => data.scheduleTitle = v, 10)
    data.schedule.forEach((row, index) => {
      const label = schedule[index][0]
      add(label + ' 항목명', row[0], v => row[0] = v, 8)
      row.slice(1).forEach((value, i) => {
        const range = row.length === 3
        add(label + ' ' + (i + 1), value, v => row[i + 1] = v, range ? 13 : 5, range ? 'range' : 'time')
      })
    })
    add('일정 하단 안내', data.scheduleNote, v => data.scheduleNote = v)
  } else if (id === 'phone') {
    add('내선 제목', data.phoneTitle, v => data.phoneTitle = v, 14)
    add('이용 방법', data.phoneNote, v => data.phoneNote = v)
    data.extensions.forEach((row, index) => {
      const label = extensions[index][0]
      add(label + ' 부서명', row[0], v => row[0] = v, 20)
      add(label + ' 이용 시간', row[1], v => row[1] = v, 13, 'hours')
      add(label + ' 내선', row[2], v => row[2] = v, 4, 'number')
    })
  } else {
    const topic = data.topics.find(t => t.id === id)!
    add('제목', topic.title, v => topic.title = v, 24)
    add('한 줄 요약', topic.hint, v => topic.hint = v, 100)
    if (topic.notice) {
      const notice = topic.notice
      add('확인 상태', notice.status, v => notice.status = v, 12, 'status')
      add('안내 기준 제목', notice.title, v => notice.title = v, 48)
      add('확인 후 공개할 기준', notice.resolution, v => notice.resolution = v, 600, 'resolution')
      add('확인 필요 · 문의 안내', notice.text, v => notice.text = v)
      add('이용 안내문 요약', notice.guide, v => notice.guide = v)
      add('비교 자료명', notice.source, v => notice.source = v, 48)
      add('비교 문구', notice.terms, v => notice.terms = v)
    }
    topic.lines.forEach((line, i) => add('안내 ' + (i + 1), line, v => topic.lines[i] = v))
    topic.more?.forEach((part, i) => {
      const name = '상세 ' + (i + 1)
      add(name + ' 제목', part.title, v => part.title = v, 48)
      part.lines.forEach((line, j) => add(name + ' · 문단 ' + (j + 1), line, v => part.lines[j] = v))
    })
  }
  return fields
}

const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const range = /^(?:[01]\d|2[0-3]):[0-5]\d ~ (?:[01]\d|2[0-3]):[0-5]\d$/

// Called after hasShape has checked every property and array length.
export function validateGuide(data: GuideContent): string {
  for (const [i, topic] of data.topics.entries()) {
    const original = topics[i]
    if (topic.id !== original.id || topic.group !== original.group) return '안내 항목과 분류는 변경할 수 없습니다.'
    if (topic.notice) {
      const { status, resolution } = topic.notice
      if (status !== '확인 필요' && status !== '운영 확인 완료') return '운영 확인 상태를 선택해 주세요.'
      if (status === '운영 확인 완료' && !resolution.trim()) return '확인 후 공개할 운영 기준을 입력해 주세요.'
    }
  }
  for (const rows of [data.schedule, data.extensions]) {
    if (new Set(rows.map(row => row[0].trim())).size !== rows.length) return '일정 또는 부서 이름이 중복됐어요.'
  }
  for (const id of guideSections) {
    for (const { label, value, max, kind } of guideFields(data, id)) {
      const prefix = guideTitle(guideDefaults, id) + ' · ' + label
      if (kind === 'resolution' && value === '') continue
      if (!value.trim() || value.length > max) return prefix + ' 항목은 1~' + max + '자로 입력해 주세요.'
      const text = value.normalize('NFKC').replace(/[\p{Cf}\s]/gu, '')
      if (/[<>]|https?:|data:|www\.|비밀번호|비번|암호|와이파이(?:이름|명)|네트워크이름|wi-?fi[:=]|ssid|password|passphrase|(?:pw|pwd|psk)[:=]/i.test(text))
        return '공개 안내에 링크, 태그, 접속 정보를 입력할 수 없어요.'
      if (id === 'internet' && /[^가-힣.,!?·()"'‘’“”]/.test(text.replace(/wi-?fi/gi, '')))
        return '객실 접속 안내에는 한글로 안내문 위치나 문의 방법만 적어 주세요.'
      if (kind === 'time' && !clock.test(value)) return prefix + ' 시간을 확인해 주세요.'
      if ((kind === 'range' || (kind === 'hours' && value !== '24시간')) &&
          (!range.test(value) || value.slice(0, 5) >= value.slice(-5))) return prefix + ' 시간 범위를 확인해 주세요.'
      if (kind === 'number' && !/^\d{3,4}$/.test(value)) return prefix + ' 번호는 3~4자리 숫자로 입력해 주세요.'
    }
  }
  for (const row of data.schedule) {
    if (row.slice(2).some((value, i) => value.slice(0, 5) <= row[i + 1].slice(-5)))
      return row[0] + ' 시간을 순서대로 입력해 주세요.'
  }
  if (new Set(data.extensions.map(row => row[2])).size !== data.extensions.length)
    return '중복된 내선번호를 확인해 주세요.'
  return ''
}

export function guideReview(prev: GuideContent, next: GuideContent): string[] {
  return next.topics.flatMap((topic, i) => {
    if (!topic.notice && topic.id !== 'internet') return []
    if (JSON.stringify(topic) === JSON.stringify(prev.topics[i])) return []
    if (!topic.notice) return ['객실 안내에 네트워크 식별 정보나 접속 정보가 없습니다.']
    return [topic.notice.status === '운영 확인 완료'
      ? topic.title + ' 기준을 운영 담당자와 확인했고, 공개 문구와 본문이 일치합니다.'
      : topic.title + ' 자료를 대조했고, 미확정 기준은 확인 필요로 표시합니다.']
  })
}
