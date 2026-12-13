export type Review = {
  id: number
  author: {
    ko: string
    en: string
  }
  date: string
  category: {
    ko: string
    en: string
  }
  headline: {
    ko: string
    en: string
  }
  content: {
    ko: string
    en: string
  }
  highlights: {
    ko: string[]
    en: string[]
  }
  initial: string
  link: string
  platform: 'blog'
  thumbnail: string
}

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: { ko: '뚱기 님', en: 'Ddoonggi' },
    date: '2026.02',
    category: { ko: 'VIP 2주 후기', en: 'VIP 2-week stay' },
    headline: {
      ko: '객실 기본기부터 베이비스파까지 고르게 담아낸 이용기',
      en: 'A balanced stay review from room quality to baby spa',
    },
    content: {
      ko: 'VIP룸 2주 이용 후기에서 객실 컨디션과 위생 관리, 24시간 확인 가능한 신생아실, 베이비스파·목욕교육까지 전반 만족도가 높았다고 전합니다.',
      en: 'This 2-week VIP review highlights strong room condition, hygiene routines, a nursery viewable anytime, and high satisfaction with baby spa and bathing education.',
    },
    highlights: {
      ko: ['객실 컨디션', '24시간 신생아실 확인', '베이비스파'],
      en: ['Room condition', '24/7 nursery viewing', 'Baby spa'],
    },
    initial: '뚱',
    link: 'https://blog.naver.com/wodllove2/224199420109',
    platform: 'blog',
    thumbnail: '/img/retreat/babyspa/babyspa1.webp',
  },
  {
    id: 2,
    author: { ko: '하용이네', en: "Hayong's Story" },
    date: '2024.10',
    category: { ko: '대기방 시작 후기', en: 'Started from waiting room' },
    headline: {
      ko: '조기출산 상황에서도 케어 동선이 안정적이었던 후기',
      en: 'A review showing stable care flow even after early delivery',
    },
    content: {
      ko: '조기출산으로 대기방부터 시작했지만 상담실 앞 신생아실 동선과 빠른 케어 대응이 특히 좋았고, 마사지·유축·식사 흐름도 실사용 관점에서 자세히 담긴 후기예요.',
      en: 'Even starting from a waiting room due to early delivery, this review praises fast nursery-side care flow and gives practical details on massage, pumping, and meals.',
    },
    highlights: {
      ko: ['빠른 케어 대응', '신생아실 동선', '마사지·유축 루틴'],
      en: ['Fast care response', 'Nursery flow', 'Massage and pumping routine'],
    },
    initial: '하',
    link: 'https://blog.naver.com/jjcokoboolhj/223630616760',
    platform: 'blog',
    thumbnail: '/img/infantroom.webp',
  },
  {
    id: 3,
    author: { ko: '꼬대장 님', en: 'Kkodaejang' },
    date: '2026.04',
    category: { ko: '산전 케어 후기', en: 'Prenatal care review' },
    headline: {
      ko: '컨디션에 맞춘 강도 조절과 패키지 선택 포인트',
      en: 'A helpful guide to tailored intensity and package choice',
    },
    content: {
      ko: '산전케어 후기로, 컨디션에 맞춰 강도를 조절해주는 세심한 마사지와 산전·산후 패키지 구성이 구체적으로 정리되어 있어 관리 선택에 도움이 되는 글입니다.',
      en: 'A prenatal care-focused review that details tailored massage intensity and package options, useful for deciding between prenatal and postpartum care programs.',
    },
    highlights: {
      ko: ['강도 조절 마사지', '산전·산후 패키지', '관리 선택 참고'],
      en: ['Tailored massage', 'Pre and postpartum packages', 'Care planning'],
    },
    initial: '꼬',
    link: 'https://blog.naver.com/kkodaejang/224247014451',
    platform: 'blog',
    thumbnail: '/img/retreat/oil.webp',
  },
  {
    id: 4,
    author: { ko: '오늘 님', en: 'Oneul' },
    date: '2025.04',
    category: { ko: 'VIP 2주 기록', en: 'VIP 2-week diary' },
    headline: {
      ko: '남편 동선과 붓기 관리까지 함께 본 생활형 후기',
      en: 'A practical stay diary that also covers partner flow and swelling care',
    },
    content: {
      ko: 'VIP 2주 기록 중심 후기로 객실 기본기와 신생아실/젤리캠 접근성, 남편 동반 동선, 붓기 관리에 도움된 마사지 경험까지 균형 있게 다뤘습니다.',
      en: 'This 2-week VIP diary balances room basics, nursery/JellyCam access, partner-friendly flow, and massage experiences that helped with swelling recovery.',
    },
    highlights: {
      ko: ['젤리캠 접근성', '남편 동반 동선', '붓기 관리 마사지'],
      en: ['JellyCam access', 'Partner-friendly flow', 'Swelling care massage'],
    },
    initial: '오',
    link: 'https://blog.naver.com/dongkozip/223828057989',
    platform: 'blog',
    thumbnail: '/img/retreat/about/us/afternoon.webp',
  },
  {
    id: 5,
    author: { ko: '단비 님', en: 'Danbi' },
    date: '2026.02',
    category: { ko: '내돈내산 VIP 후기', en: 'Self-paid VIP review' },
    headline: {
      ko: '웰컴키트와 회복 루틴 만족도가 잘 드러나는 후기',
      en: 'A review that clearly shows satisfaction with amenities and recovery rhythm',
    },
    content: {
      ko: '내돈내산 VIP 후기에서 웰컴키트·객실 비품·유축 환경과 함께 세탁/청소 서비스 만족도가 높고, 모자동실과 회복 루틴이 편했다는 점이 핵심입니다.',
      en: 'A self-paid VIP review emphasizing welcome kit quality, in-room pumping setup, and highly rated laundry/cleaning support that made recovery and rooming-in easier.',
    },
    highlights: {
      ko: ['웰컴키트', '유축 환경', '세탁·청소 서비스'],
      en: ['Welcome kit', 'Pumping setup', 'Laundry and cleaning'],
    },
    initial: '단',
    link: 'https://blog.naver.com/taetae_1201/224179921722',
    platform: 'blog',
    thumbnail: '/img/retreat/room/amenity/ameniti_moltonbrown2.webp',
  },
  {
    id: 6,
    author: { ko: '초이 님', en: 'Choi' },
    date: '2026.01',
    category: { ko: 'Prestige 13박 14일', en: 'Prestige 13-night stay' },
    headline: {
      ko: '입소 초기 교육부터 하루 루틴까지 촘촘히 기록한 후기',
      en: 'A detailed stay review from early education to the daily rhythm',
    },
    content: {
      ko: '프레스티지 13박14일 후기로 입소 초기 교육(수유·기저귀·유축)과 2:1 케어, 식단·간식·프로그램 참여 동선까지 실제 하루 루틴을 구체적으로 정리했어요.',
      en: 'A 13-night Prestige review covering early education (feeding, diapering, pumping), 2:1 infant care, and a realistic daily rhythm of meals, snacks, and programs.',
    },
    highlights: {
      ko: ['수유·기저귀 교육', '2:1 케어', '식단·간식 루틴'],
      en: ['Feeding education', '2:1 care', 'Meals and snacks rhythm'],
    },
    initial: '초',
    link: 'https://blog.naver.com/rlorxya/224158217705',
    platform: 'blog',
    thumbnail: '/img/retreat/room/prestige_livingroom3.webp',
  },
  {
    id: 7,
    author: { ko: 'serrri 님', en: 'Serrri' },
    date: '2025.12',
    category: { ko: 'VIP 2주 + 베이비스파', en: 'VIP 2-week + baby spa' },
    headline: {
      ko: '더헬리아 산후조리원 VIP룸 이용후기',
      en: 'The Helia VIP Room Review',
    },
    content: {
      ko: 'VIP 2주 이용과 베이비스파 중심 후기로, 모자동실 대응·신생아실 수유콜 지원·젤리캠 접근성, 식사 만족도와 목욕교육 경험을 구체적으로 정리한 글입니다.',
      en: 'A VIP 2-week review centered on baby spa, covering rooming-in support, nursery call response, JellyCam access, meal satisfaction, and hands-on bathing education.',
    },
    highlights: {
      ko: ['베이비스파', '수유콜 지원', '목욕 교육'],
      en: ['Baby spa', 'Nursery call support', 'Bathing education'],
    },
    initial: '세',
    link: 'https://blog.naver.com/serrri/224106408914',
    platform: 'blog',
    thumbnail: '/img/retreat/room/vip_livingroom2.webp',
  },
  {
    id: 8,
    author: { ko: 'fullcart 님', en: 'Fullcart' },
    date: '2026.02',
    category: { ko: 'VVIP 2주 + 산후마사지', en: 'VVIP 2-week + postpartum massage' },
    headline: {
      ko: '더헬리아 산후조리원 VVIP룸 이용후기',
      en: 'The Helia VVIP Room Review',
    },
    content: {
      ko: 'VVIP 2주 후기에서 객실 비품(원목 아기침대·메델라 유축기·좌욕기), 매일 청소/산모복 관리, 신생아실 관찰·수유콜 동선, 산후마사지 체감까지 실사용 관점으로 소개합니다.',
      en: 'This VVIP 2-week review details room amenities, daily cleaning and gown care, nursery visibility with flexible call flow, and practical postpartum massage outcomes.',
    },
    highlights: {
      ko: ['원목 아기침대', '수유콜 동선', '산후마사지 체감'],
      en: ['Wooden baby crib', 'Flexible feeding-call flow', 'Postpartum massage outcomes'],
    },
    initial: '풀',
    link: 'https://blog.naver.com/fullcart/224186390662',
    platform: 'blog',
    thumbnail: '/img/retreat/room/vvip_livingroom2.webp',
  },
]
