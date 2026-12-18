import Image from 'next/image'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { ArrowUpRight, Plus } from 'lucide-react'
import type { Locale } from '@/components/header/types'
import { TourViewer } from './TourViewer'
import s from '../Helia.module.css'

const coOpLogos = [
  { src: '/img/logo/BodyFriend.png', alt: 'Bodyfriend' },
  { src: '/img/logo/LaCloud.png', alt: 'La Cloud' },
  { src: '/img/logo/LGElectronics.png', alt: 'LG Electronics' },
  { src: '/img/logo/Medela.png', alt: 'Medela' },
  { src: '/img/logo/MoltonBrown.png', alt: 'Molton Brown' },
  { src: '/img/logo/Philips.png', alt: 'Philips' },
  { src: '/img/logo/Dyson.png', alt: 'Dyson' },
  { src: '/img/logo/JellyView.png', alt: 'Jelly View' },
  { src: '/img/logo/Libero.png', alt: 'Libero' },
  { src: '/img/logo/Cesco.png', alt: 'Cesco' },
  { src: '/img/logo/Secom.png', alt: 'Secom' },
  { src: '/img/logo/Evian.png', alt: 'Evian' },
  { src: '/img/logo/THALIC_Origin.png', alt: 'Thalac' },
  { src: '/img/logo/tempur.png', alt: 'Tempur' },
]

export function AboutPageShowcase({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  const spaces = [
    {
      image: '/img/retreat/room/prestige5.webp',
      alt: ko ? '프레스티지 객실의 침실' : 'The Prestige bedroom',
      title: ko ? '엄마가 쉬는 객실' : 'A room of your own',
      text: ko ? '창가에 볕이 드는 시간에는 커튼을 열고, 낮잠이 필요할 때는 조명을 낮춰 보세요. 객실마다 온도와 조명을 직접 조절할 수 있어요.' :
        'Draw back the curtains for the morning sun or dim the lights for a nap. Set the temperature and lighting in your suite to suit you.',
      label: ko ? '객실 둘러보기' : 'Explore our suites',
      href: '/room-suites/prestige',
    },
    {
      image: '/img/retreat/infant/infant1.webp',
      alt: ko ? '복도 통창으로 바라본 신생아실' : 'The nursery seen through the corridor windows',
      title: ko ? '아기가 지내는 신생아실' : 'Close to your baby',
      text: ko ? '신생아실 1실과 2실에서 전담 간호 인력이 24시간 아기를 돌봅니다. 복도에서는 통창으로, 객실에서는 젤리캠으로 아기를 만날 수 있어요.' :
        'Our nurses care for babies around the clock in Nursery 1 and Nursery 2. See your baby through the corridor windows or on JellyCam from your suite.',
      label: ko ? '신생아실 알아보기' : 'Inside the nursery',
      href: '/service/infant-room',
    },
  ]
  const day = [
    {
      label: 'Morning', image: '/img/retreat/table/selected/fish.webp',
      heading: ko ? '아침 식사와 모자동실' : 'Breakfast and time together',
      text: ko ? '아침을 먹고 아기를 객실로 맞이해요. 수유와 유축 사이에는 오전 간식이 준비됩니다.' :
        'After breakfast, spend time with your baby in your suite. A morning snack arrives between feeds.',
      href: '#dining', link: ko ? '식단 보기' : 'Explore dining',
    },
    {
      label: 'Afternoon', image: '/img/retreat/class.webp',
      heading: ko ? '배우고 쉬어 가는 오후' : 'Time to learn or rest',
      text: ko ? '점심 후에는 아기 돌보는 법을 배우거나 스파에서 쉬어 가세요. 오후 간식도 챙겨 드려요.' :
        'After lunch, join a class, book a treatment or rest in your room. We also serve an afternoon snack.',
      href: '/service/moms-class', link: ko ? '교육 일정 보기' : 'Class schedule',
    },
    {
      label: 'Evening', image: '/img/retreat/evening.webp',
      heading: ko ? '아기와 함께하는 저녁' : 'An evening with your baby',
      text: ko ? '저녁 식사 후에는 아기와 다시 객실에서 만나요. 모자동실을 마치면 간식을 드시며 편하게 하루를 마무리하세요.' :
        'After dinner your baby returns for evening rooming-in. Enjoy a last snack together or once your baby is back in the nursery.',
      href: '/stories/faq', link: ko ? '생활 안내 보기' : 'Read our guest guide',
    },
  ]

  return (
    <div className={s.story}>
      <section id="spaces">
        <header className={s.lead}>
          <span className={s.label}>Our spaces</span>
          <h2>{ko ? <>엄마는 편안하게,<br />아기는 가까이에</> : <>Room to rest,<br />close to your baby</>}</h2>
        </header>
        <div className={s.spaces}>
          {spaces.map(space => (
            <article key={space.href}>
              <div className={s.photo}>
                <Image src={space.image} alt={space.alt} fill unoptimized />
              </div>
              <h3>{space.title}</h3>
              <p>{space.text}</p>
              <Link className={s.link} href={`/${locale}${space.href}`}>{space.label}<ArrowUpRight /></Link>
            </article>
          ))}
        </div>
      </section>
      <TourViewer locale={locale} />
      <section id="daily-life">
        <header className={s.sectionTitle}>
          <h2 lang="en">A Day <em>at The Helia</em></h2>
          {ko && <span>더헬리아에서의 하루</span>}
        </header>
        <div className={s.day}>
          {day.map(item => (
            <article key={item.label}>
              <div className={s.photo}><Image src={item.image} alt="" fill sizes="(max-width:760px) 88vw, 28vw" /></div>
              <span className={s.label}>{item.label}</span>
              <h3>{item.heading}</h3>
              <p>{item.text}</p>
              <Link className={s.link} href={`/${locale}${item.href}`}>{item.link}<ArrowUpRight /></Link>
            </article>
          ))}
        </div>
        <div className={s.timetable}>
          <Link className={s.link} href={`/${locale}/service/helia-spa`}>{ko ? '스파 이용 시간' : 'Spa hours'} <ArrowUpRight /></Link>
          <span>{ko ? '바디 마사지　월–토 10:00–17:00' : 'Body massage　Mon–Sat 10:00–17:00'}</span>
          <span>{ko ? '가슴 마사지　월·수·금 10:00–13:30' : 'Breast care　Mon, Wed, Fri 10:00–13:30'}</span>
        </div>
        <p className={s.note}>{ko ? '교육 일정은 원내에 비치된 일정표에서 확인해 주세요.' : 'Please check the class schedule on display during your stay.'}</p>
      </section>
      <details className={s.partners}>
        <summary>{ko ? '더헬리아와 함께하는 브랜드' : 'Our partners'}<Plus aria-hidden /></summary>
        <div>{coOpLogos.map(logo => <span key={logo.src}>
          <Image src={logo.src} alt={logo.alt} fill sizes="120px" />
        </span>)}</div>
      </details>
    </div>
  )
}
