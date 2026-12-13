import { createHash } from 'node:crypto'
import type { Locale } from '@/components/header/types'
import { defaults, roomTypes, type Content } from './content'
import { prestigeMeals, prestigeTransfer } from './facilities'

const previous = {
  ko: {
    arrival: '5층 안내 데스크에서 먼저 접수해 주세요. 담당자가 6층 상담실로 안내해 드립니다.',
    meals: '보호자 식사 (주말 3끼, 총 12회)',
    transfer: '의전 서비스 (입실·퇴실 선택)',
  },
  en: {
    arrival: 'Please check in at reception on the fifth floor. We will accompany you to the consultation room on the sixth floor.',
    meals: 'Partner Meal (Weekends, 12 total)',
    transfer: 'VIP Transfer (Check-in / Check-out)',
  },
}

// SHA-256 of the previous question + newline + answer (first 16 hex digits).
// Match both fields so we never replace an editor's changes or restore deleted entries.
const previousFaq: Record<string, Record<Locale, string>> = {
  0: { ko: '0eb6de7be1a5f120', en: 'f7bea182f7123fd7' },
  1: { ko: '50df86b162126e26', en: '76a87676f0c5a2b0' },
  4: { ko: 'cdafde71d4de9a79', en: 'aa2a48bf0350ebfe' },
  5: { ko: '3da7eae5f9459cc2', en: '66c4977edeca309c' },
  6: { ko: 'fe03aa25547b398c', en: '7062c92553e0d90f' },
}

export function upgradeRoomContent(data: Content) {
  const prestige = roomTypes.indexOf('PRESTIGE')
  for (const locale of ['ko', 'en'] as const) {
    const copy = data[locale]
    const old = previous[locale]
    if (copy.arrival === old.arrival) copy.arrival = defaults[locale].arrival
    copy.features[prestige] = copy.features[prestige].split('\n').map(line => {
      if (line.trim() === old.meals) return prestigeMeals[locale]
      if (line.trim() === old.transfer) return prestigeTransfer[locale]
      return line
    }).join('\n')

    for (const item of defaults[locale].faq) {
      const saved = copy.faq.find(q => q.id === item.id)
      if (saved && previousFaq[item.id]) {
        const hash = createHash('sha256').update(saved.question + '\n' + saved.answer).digest('hex')
        if (hash.startsWith(previousFaq[item.id][locale])) {
          saved.question = item.question
          saved.answer = item.answer
        }
      }
      if (Number(item.id) >= 11 && Number(item.id) <= 20 && !saved && copy.faq.length < 80 &&
          !copy.faq.some(q => q.question.trim() === item.question)) {
        copy.faq.push(item)
      }
    }
  }
}
