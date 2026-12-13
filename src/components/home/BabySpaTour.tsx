import { useRef } from 'react'
import { motion, useTransform, wrap } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import type { Locale } from '@/components/header/types'
import { useSiteMotion } from '@/components/common/SiteMotion'
import { useSceneProgress } from './useLandingReveals'
import { LandingPhoto } from './LandingPhoto'
import s from './Journey.module.css'

const moments = [
  {
    name: { ko: '물에 익숙해지기', en: 'First splashes' },
    text: {
      ko: '전용 욕조에서 아기가 따뜻한 물에 천천히 익숙해지는 시간입니다. 작은 손이 펴지고 발끝이 움직이는 순간을 가까이서 지켜보세요.',
      en: 'A dedicated bath gives your baby time to get used to warm water. Watch for the little moments as fingers open and tiny feet begin to kick.',
    },
    photo: '/img/retreat/babyspa/spa-front.webp',
    alt: {ko:'유리문 너머로 보이는 더헬리아 베이비 스파와 전용 욕조', en:'The Helia Baby Spa and its dedicated bath seen through the glass doors'},
  },
  {
    name: { ko: '부모와의 교감', en: 'Bonding' },
    text: {
      ko: '아기에게 나지막이 말을 걸어 보세요. 익숙한 목소리는 아기가 긴장을 푸는 데 도움이 됩니다. 부모님도 눈빛과 몸짓을 보며 아기가 편안해하는 순간을 알아갈 수 있어요.',
      en: 'Talk softly to your baby. Your familiar voice can help them relax, and their expressions and movements can tell you when they feel comfortable.',
    },
    photo: '/img/retreat/hand.webp',
    alt: {ko:'부모의 손가락을 꼭 쥔 아기의 손', en:'A baby holding a parent’s finger'},
  },
  {
    name: { ko: '1:1 목욕 실습', en: 'Bathing lesson' },
    text: {
      ko: '스파가 끝나면 선생님과 함께 직접 아기를 목욕시켜 봅니다. 아기를 안는 자세부터 목욕 후 기저귀를 채우는 순서까지, 집에서 궁금할 일들을 미리 연습해 보세요.',
      en: 'After the spa, practise bathing your baby with one-to-one guidance. From holding your baby to changing a diaper afterwards, rehearse the routine you’ll use at home.',
    },
    photo: '/img/retreat/spa/bath-lesson.webp',
    alt: {ko:'전용 욕조 앞에서 목욕 수건을 함께 준비하는 선생님과 엄마', en:'A specialist and a mother preparing a towel beside the baby bath'},
  },
]

type Props = { locale:Locale, index:number, select:(index:number)=>void }

export function SpaMoment({locale,index,select}:Props) {
  const moment = moments[index]
  return <motion.div className={s.tourPhoto} onPanEnd={(_, {offset:{x,y}})=>{
    if (Math.abs(x)>Math.max(45, Math.abs(y))) select(wrap(0,moments.length,index+(x>0?-1:1)))
  }}>
    <LandingPhoto src={moment.photo} alt={moment.alt[locale]} className={s.spaPhoto}
      sizes="(max-width:960px) 120vw, max(53vw, 150svh)" unoptimized/>
  </motion.div>
}

export function BabySpaTour(props:Props) {
  const {locale,index,select} = props
  const ko = locale==='ko'
  const article = useRef<HTMLElement>(null)
  const {reduced} = useSiteMotion()
  const progress = useSceneProgress(article,'start end','end start')
  const y = useTransform(progress,[0,.5,1],['8%','0%','-6%'])
  return <article ref={article} className={s.programme} id="baby-spa" aria-labelledby="spa-heading">
    <div className={s.inlinePhoto}><SpaMoment {...props}/></div>
    <motion.div className={s.copy} style={reduced?undefined:{y}}>
      <h3 id="spa-heading" lang="en">Baby <em>Spa</em></h3>
      <h4 className={s.exclusive}>{ko?<><strong>수원 유일</strong> 베이비 스파</>:<>Suwon’s <strong>only</strong> baby spa</>}</h4>
      <div className={s.moments} role="group" aria-label={ko?'베이비 스파의 장점':'Baby spa benefits'}>
        {moments.map((m,i)=><button key={m.photo} aria-pressed={index===i} onClick={()=>select(i)}>{m.name[locale]}</button>)}
      </div>
      <div aria-live="polite"><p key={index} className={s.moment}>{moments[index].text[locale]}</p></div>
      <Link className={s.spaLink} href={'/'+locale+'/service/baby-spa'}>{ko?'베이비 스파 자세히 보기':'Explore the baby spa'} <ArrowUpRight/></Link>
    </motion.div>
  </article>
}
