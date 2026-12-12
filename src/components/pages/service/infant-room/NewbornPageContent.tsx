import Image from 'next/image'
import type { Locale } from '@/components/header/types'
import { NewbornProcess } from '@/components/nursery/NewbornProcess'
import { NewbornStrengths } from '@/components/nursery/NewbornStrengths'
import s from '@/components/ui/DetailBody.module.css'
import styles from '@/components/nursery/Nursery.module.css'

export function NewbornPageContent({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  return (
    <div className={s.sequence}>
      <section className={styles.wings}>
        <div className={styles.intro}>
          <div>
            <span className="eyebrow">Two wings</span>
            <h2>{ko ? 'A동과 B동으로 나눈 신생아실' : 'Two nurseries, in wings A and B'}</h2>
          </div>
          <p>{ko ? '더헬리아는 신생아실을 두 동으로 나누어 운영합니다. 복도를 따라 난 통창으로 아기 침대부터 간호 선생님이 아기를 돌보는 모습까지 한눈에 들어옵니다.' :
            'The Helia runs two separate nursery wings. Broad windows along the corridor give families a clear view of the bassinets and the nurses caring for their babies.'}</p>
        </div>
        <div className={styles.diptych}>
          <figure>
            <div><Image src="/img/retreat/infant/infant4.webp" alt={ko ? '신생아실과 관찰실 입구가 보이는 복도' : 'The nursery and observation room entrances'} unoptimized fill /></div>
            <figcaption>{ko ? '신생아실과 관찰실로 이어지는 복도' : 'The corridor to the nursery and observation rooms'}</figcaption>
          </figure>
          <figure>
            <div><Image src="/img/retreat/infant/infant5.webp" alt={ko ? '반대편에서 바라본 신생아실의 출입문과 통창' : 'Nursery entry and viewing window from the opposite end'} unoptimized fill /></div>
            <figcaption>{ko ? '반대편에서 바라본 신생아실 통창' : 'The viewing window from the other end of the hall'}</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.window}>
        <div className={styles.photo}>
          <Image src="/img/retreat/infant/infant1.webp" alt={ko ? '복도 통창에서 보이는 아기 침대와 개별 처치대' : 'Bassinets and individual stations seen through the nursery window'} unoptimized fill />
        </div>
        <div className={styles.intro}>
          <div>
            <span className="eyebrow">Through the glass</span>
            <h2>{ko ? '복도에서는 통창으로, 어디서든 젤리캠으로' : 'At the window or on JellyCam'}</h2>
          </div>
          <p>{ko ? '창가에 서면 아기의 작은 움직임까지 눈에 담을 수 있어요. 객실에서 쉬는 동안에도, 멀리 떨어져 있을 때도 24시간 젤리캠으로 아기를 만나세요.' :
            'Pause by the glass to watch your little one stir. From your room or further away, JellyCam lets you look in on your baby at any hour.'}</p>
        </div>
      </section>
      <NewbornStrengths locale={locale} />
      <NewbornProcess locale={locale} />
    </div>
  )
}
