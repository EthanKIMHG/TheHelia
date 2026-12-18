'use client'

import { BedUpgradeNoticeModal } from '@/components/common/BedUpgradeNoticeModal'
import type { Locale } from '@/components/header/types'
import { lines } from '@/lib/cms/content'
import { vvipBedroom, type FacilityGroup, type SuiteId } from '@/lib/cms/facilities'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
import s from './Suites.module.css'

type Photo = { src: string; alt: string; contain?: boolean }

function PhotoSet({ images, ko, compact = false }: { images: Photo[]; ko: boolean; compact?: boolean }) {
  const [index, setIndex] = useState(0)
  const current = images[index]
  const move = (by: number) => setIndex(i => (i + by + images.length) % images.length)
  return (
    <figure className={s.photos} aria-label={compact ? (ko ? '어메니티 사진' : 'Amenities gallery') : (ko ? '객실 사진' : 'Room gallery')}>
      <motion.div className={s.photo} onPanEnd={(_, {offset: {x,y}}) => {
        if (Math.abs(x) > Math.max(55, Math.abs(y))) move(x < 0 ? 1 : -1)
      }}>
        <Image src={current.src} alt={current.alt} draggable={false} fill quality={90}
          style={current.contain ? { objectFit: 'contain' } : current.src === vvipBedroom ? { objectPosition: 'center 70%' } : undefined}
          sizes={compact ? '(max-width: 860px) 88vw, 42vw' : '(max-width: 1644px) 88vw, 1440px'} />
      </motion.div>
      <figcaption>
        <span aria-live="polite"><i>{String(index + 1).padStart(2,'0')} / {String(images.length).padStart(2,'0')}</i>{current.alt}</span>
        <button type="button" aria-label={ko ? '이전 사진' : 'Previous photo'} onClick={() => move(-1)}><ArrowLeft /></button>
        <button type="button" aria-label={ko ? '다음 사진' : 'Next photo'} onClick={() => move(1)}><ArrowRight /></button>
      </figcaption>
      <div className={s.thumbs}>
        {images.map(({src, alt}, i) => (
          <button type="button" key={src} aria-label={alt} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <Image src={src} alt="" fill sizes="125px" />
          </button>
        ))}
      </div>
    </figure>
  )
}

export function RoomSuiteShowcase({ suiteId, locale, featureGroups }: {
  suiteId: SuiteId
  locale: Locale
  featureGroups: FacilityGroup[]
}) {
  const ko = locale === 'ko'
  const { highlights, carousel } = SUITE_CONTENT[suiteId][locale]
  const amenities = buildAmenityCopy(locale)
  const [gifts, linen, care] = amenities.groups
  const rooms = suiteId === 'vvip' ? carousel : [...carousel.slice(1), carousel[0]]
  return (
    <>
      <section id="glance" className={s.glance}>
        <header className={s.heading}>
          <h2><span lang="en">At a <em>Glance</em></span>{ko && '한눈에 보기'}</h2>
          <div>
            {ko && <BedUpgradeNoticeModal triggerClass={s.notice} />}
            <a href="#amenities">{ko ? '어메니티' : 'Amenities'} <ArrowDown /></a>
          </div>
        </header>
        <dl className={s.stats}>
          {highlights.map(({title,value,note}) => (
            <div key={title}><dt>{title}</dt><dd>{value}<small>{note}</small></dd></div>
          ))}
        </dl>
        <PhotoSet key={suiteId} ko={ko} images={rooms} />
        <div className={s.facilities}>
          {featureGroups.map(({ title, items }, index) => (
            <div key={index}>
              <h3>{title}</h3>
              <ul>{lines(items).map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section id="amenities" className={s.amenities}>
        <header className={s.heading}>
          <h2><span lang="en"><em>Amenities</em></span>{ko && '어메니티'}</h2>
          <p>{amenities.subtitle}</p>
        </header>
        <div className={s.provisions}>
          <PhotoSet compact ko={ko} images={AMENITY_IMAGES.map(item => ({src:item.src, alt:ko ? item.altKo : item.altEn}))} />
          <div>
            {[linen,care,gifts].map(({title,items}) => (
              <div key={title} className={s.group}>
                <h3>{title}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
            <p>{amenities.notice}</p>
          </div>
        </div>
      </section>
      <section className={s.breakfast}>
        <div>
          <span className="eyebrow">Partner Breakfast</span>
          <h2>{ko ? '보호자 조식 서비스' : 'Complimentary breakfast'}</h2>
        </div>
        <p>{ko ? '토스트와 시리얼, 우유와 주스, 다양한 간식을 무료로 이용하실 수 있습니다.' :
          'Partners can enjoy toast, cereal, milk, juice and a selection of snacks at no extra charge.'}</p>
        <span>07:00 – 10:00</span>
      </section>
    </>
  )
}

const AMENITY_IMAGES: Array<{ src: string; altKo: string; altEn: string }> = [
  { src: "/img/retreat/room/amenity/ameniti_moltonbrown2.webp", altKo: "몰튼 브라운 어메니티", altEn: "Molton Brown amenities" },
  { src: "/img/retreat/towels.webp", altKo: "수건 세트", altEn: "Towel set" },
  { src: "/img/headerpreview/price.webp", altKo: "산모복", altEn: "Loungewear" },
];


const SUITE_CONTENT: Record<SuiteId, Record<Locale, {
  highlights: Array<{ title: string; value: string; note: string }>
  carousel: Photo[]
}>> = {
  prestige: {
    ko: {
      highlights: [
          { title: "객실 크기", value: "13평 / 43㎡", note: "투룸형 · 필드뷰" },
          { title: "베드", value: "슈퍼싱글 2대", note: "템퍼 1대 · 라클라우드 1대" },
          { title: "신생아 케어", value: "2 : 1", note: "단독 신생아실 이용" },
        ],
      carousel: [
        { src: "/img/retreat/room/prestige_livingroom3.webp", alt: "PRESTIGE 거실과 침실" },
        { src: "/img/retreat/room/prestige9.webp", alt: "PRESTIGE 거실" },
        { src: "/img/retreat/room/prestige_livingroom7.webp", alt: "PRESTIGE 거실에서 바라본 침실" },
        { src: "/img/retreat/room/prestige5.webp", alt: "PRESTIGE 침실" },
        { src: "/img/retreat/room/prestige8.webp", alt: "PRESTIGE 욕실" },
        { src: "/img/retreat/room/prestige_bathroom2.webp", alt: "PRESTIGE 샤워 부스와 세면대" },
        { src: "/img/retreat/room/prestige_stoke_babychair1.webp", alt: "PRESTIGE 아기 침대" },
        { src: "/img/retreat/room/prestige_medela_symphony.webp", alt: "PRESTIGE 메델라 심포니 유축기" },
        { src: "/img/retreat/room/prestige_standbyme.webp", alt: "PRESTIGE LG 스탠바이미" },
        { src: "/img/retreat/room/prestige_styler.webp", alt: "PRESTIGE 스타일러" },
        { src: "/img/retreat/room/prestige_livingroom5.webp", alt: "PRESTIGE 스타일러와 미니바" },
        { src: "/img/retreat/room/prestige_dyson.webp", alt: "PRESTIGE 다이슨 에어랩" },
      ],
    },
    en: {
      highlights: [
            { title: "Size", value: "13 pyeong / 43㎡", note: "Two-room, Field View" },
            { title: "Bed", value: "Twin beds", note: "Tempur & La Cloud super singles" },
            { title: "Care", value: "2 : 1 Ratio", note: "Private Nursery Room" },
         ],
      carousel: [
        { src: "/img/retreat/room/prestige_livingroom3.webp", alt: "PRESTIGE Living area and bedroom" },
        { src: "/img/retreat/room/prestige9.webp", alt: "PRESTIGE Lounge" },
        { src: "/img/retreat/room/prestige_livingroom7.webp", alt: "PRESTIGE Bedroom from the lounge" },
        { src: "/img/retreat/room/prestige5.webp", alt: "PRESTIGE Bedroom" },
        { src: "/img/retreat/room/prestige8.webp", alt: "PRESTIGE Bathroom" },
        { src: "/img/retreat/room/prestige_bathroom2.webp", alt: "PRESTIGE Shower and vanity" },
        { src: "/img/retreat/room/prestige_stoke_babychair1.webp", alt: "PRESTIGE Crib" },
        { src: "/img/retreat/room/prestige_medela_symphony.webp", alt: "PRESTIGE Medela Symphony breast pump" },
        { src: "/img/retreat/room/prestige_standbyme.webp", alt: "PRESTIGE LG StanbyME" },
        { src: "/img/retreat/room/prestige_styler.webp", alt: "PRESTIGE Clothing care" },
        { src: "/img/retreat/room/prestige_livingroom5.webp", alt: "PRESTIGE Styler and minibar" },
        { src: "/img/retreat/room/prestige_dyson.webp", alt: "PRESTIGE Dyson Airwrap" },
      ],
    },
  },
  vvip: {
    ko: {
      highlights: [
          { title: "객실 크기", value: "10평 / 33㎡", note: "원룸형 · 필드뷰" },
          { title: "베드", value: "템퍼 모션베드 K", note: "킹 사이즈" },
          { title: "신생아 케어", value: "3.5 : 1", note: "전문 케어팀 상주" },
        ],
      carousel: [
        { src: "/img/retreat/room/vvip2.webp", alt: "VVIP 입구" },
        { src: vvipBedroom, alt: "VVIP 침실" },
        { src: "/img/retreat/room/vvip_sagepole_babybed.webp", alt: "VVIP 세이지폴 아기 침대" },
        { src: "/img/retreat/room/vvip_window.webp", alt: "VVIP 창가 안마의자" },
        { src: "/img/retreat/room/prestige_medela_symphony.webp", alt: "VVIP 메델라 심포니 유축기" },
        { src: "/img/retreat/room/vvip5.webp", alt: "VVIP 욕실" },
        { src: "/img/retreat/room/vvip6.webp", alt: "VVIP 세면대" },
        { src: "/img/retreat/room/vvip7.webp", alt: "VVIP 스타일러" },
      ],
    },
    en: {
      highlights: [
            { title: "Size", value: "10 pyeong / 33㎡", note: "Studio, Field View" },
            { title: "Bed", value: "Tempur Motion Bed K", note: "King Size" },
            { title: "Care", value: "3.5 : 1 Ratio", note: "Professional Team" },
         ],
      carousel: [
        { src: "/img/retreat/room/vvip2.webp", alt: "VVIP Entrance" },
        { src: vvipBedroom, alt: "VVIP Bedroom" },
        { src: "/img/retreat/room/vvip_sagepole_babybed.webp", alt: "VVIP Sagepole crib" },
        { src: "/img/retreat/room/vvip_window.webp", alt: "VVIP Massage chair by the window" },
        { src: "/img/retreat/room/prestige_medela_symphony.webp", alt: "VVIP Medela Symphony breast pump" },
        { src: "/img/retreat/room/vvip5.webp", alt: "VVIP Bathroom" },
        { src: "/img/retreat/room/vvip6.webp", alt: "VVIP Vanity" },
        { src: "/img/retreat/room/vvip7.webp", alt: "VVIP Clothing care" },
      ],
    },
  },
  vip: {
    ko: {
      highlights: [
          { title: "객실 크기", value: "8.5평 / 28㎡", note: "원룸형 · 시티뷰" },
          { title: "베드", value: "라클라우드 모션베드 Q", note: "퀸 사이즈" },
          { title: "신생아 케어", value: "3.5 : 1", note: "전문 케어팀 상주" },
        ],
      carousel: [
        { src: "/img/headerpreview/vip.webp", alt: "VIP 침실" },
        { src: "/img/retreat/room/vip_livingroom2.webp", alt: "VIP 객실 전경" },
        { src: "/img/retreat/room/vip_livingroom5.webp", alt: "VIP 침대와 안마의자" },
        { src: "/img/retreat/room/suite_lounge.webp", alt: "VIP 소파와 TV" },
        { src: "/img/retreat/room/vip_bathroom1.webp", alt: "VIP 샤워 부스와 세면대" },
        { src: "/img/retreat/room/vip.webp", alt: "VIP 세면대" },
        { src: "/img/retreat/room/vip_styler2.webp", alt: "VIP 스타일러", contain: true },
        { src: "/img/retreat/room/vip_medela_lactina.webp", alt: "VIP 메델라 락티나 유축기" },
      ],
    },
    en: {
      highlights: [
            { title: "Size", value: "8.5 pyeong / 28㎡", note: "Studio, City View" },
            { title: "Bed", value: "La Cloud Motion Bed Q", note: "Queen Size" },
            { title: "Care", value: "3.5 : 1 Ratio", note: "Professional Team" },
         ],
      carousel: [
        { src: "/img/headerpreview/vip.webp", alt: "VIP Bedroom" },
        { src: "/img/retreat/room/vip_livingroom2.webp", alt: "VIP Room overview" },
        { src: "/img/retreat/room/vip_livingroom5.webp", alt: "VIP Bed and massage chair" },
        { src: "/img/retreat/room/suite_lounge.webp", alt: "VIP Sofa and TV" },
        { src: "/img/retreat/room/vip_bathroom1.webp", alt: "VIP Shower and vanity" },
        { src: "/img/retreat/room/vip.webp", alt: "VIP Vanity" },
        { src: "/img/retreat/room/vip_styler2.webp", alt: "VIP LG Styler", contain: true },
        { src: "/img/retreat/room/vip_medela_lactina.webp", alt: "VIP Medela Lactina breast pump" },
      ],
    },
  },
};

function buildAmenityCopy(locale: Locale) {
  const isKo = locale === "ko";
  return {
    subtitle: isKo
      ? "산모와 가족이 머무는 동안 필요한 물품을 세심하게 갖추었습니다."
      : "What we provide for you, your baby and your partner.",
    notice: isKo
      ? "* 물품 재고 상황에 따라 일부 품목이 변경될 수 있습니다."
      : "* Items may vary depending on inventory availability.",
    groups: [
      {
        title: isKo ? "웰컴 & 굿바이 기프트" : "Welcome & Goodbye Gifts",
        items: isKo
          ? [
              "웰컴 기프트 (머그 텀블러, 생리대, 베베숲 물티슈, 호두강정, 리베로 기저귀 1팩 등)",
              "굿바이 기프트 (아기 욕조, 젖병, 아기 이불, 가제 손수건, 차량용 안전운전 스티커 등)",
            ]
          : [
              "Welcome gift set (mug tumbler, sanitary pads, wet wipes, walnut sweets, Libero diapers, etc.)",
              "Goodbye gift set (baby bathtub, bottle, baby blanket, baby towel, car safety driving sticker, etc.)",
            ],
      },
      {
        title: isKo ? "어메니티 & 리넨" : "Amenities & Linen",
        items: isKo
          ? [
              "몰튼 브라운 4종 어메니티",
              "수건 4장 (발수건 1장 포함)",
              "수유 쿠션 & 회음부 방석",
              "산모복 2벌, 보호자 생활복 1벌",
              "실내용 슬리퍼",
            ]
          : [
              "Molton Brown four-piece amenity set",
              "Four towels including one bath mat",
              "Nursing cushion & perineal pillow",
              "Two gowns and one set of partner loungewear",
              "Indoor Slippers"
            ],
      },
       {
        title: isKo ? "케어 & 위생" : "Care & Hygiene",
        items: isKo
          ? [
              "손 소독제",
              "각티슈",
              "롤휴지",
              "헤어드라이기"
            ]
          : [
              "Hand sanitiser and wipes",
              "Tissue box",
              "Toilet paper",
              "Hair dryer"
            ],
      },

    ],
  };
}
