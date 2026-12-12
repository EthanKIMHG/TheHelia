'use client'

import { Plus } from 'lucide-react'

import { FAQ_ITEMS } from '@/components/stories/faq-data'
import styles from '@/components/ui/EditorialPages.module.css'
import { useOptionalThemeLocale } from '@/context/theme-locale-context'

const FAQ_GROUPS = [
  { id: 'care', ko: '입실과 가족 방문', en: 'Admission & visiting', items: [0, 1, 3] },
  { id: 'stay', ko: '준비물과 생활', en: 'Preparing for your stay', items: [4, 5, 6, 9] },
  { id: 'booking', ko: '예약과 결제', en: 'Booking & payment', items: [2, 7, 8, 10] },
] as const

export function FaqPageContent(): React.JSX.Element {
  const context = useOptionalThemeLocale()
  const locale = context?.locale ?? 'ko'
  const isKo = locale === 'ko'

  return (
    <div className={`${styles.content} ${styles.faqLayout}`}>
      <aside className={styles.aside}>
        <h2 className={styles.label}>{isKo ? '질문 주제' : 'Browse by topic'}</h2>
        <nav className={styles.index} aria-label={isKo ? '질문 주제' : 'Question topics'}>
          {FAQ_GROUPS.map((group, index) => (
            <a key={group.id} href={`#faq-${group.id}`}><span>{group[locale]}</span><span aria-hidden>{String(index + 1).padStart(2, '0')}</span></a>
          ))}
        </nav>
        <div className={styles.faqContact}>
          <p className={styles.body}>{isKo ? '조금 더 자세한 상담이 필요하신가요?' : 'Would you like to talk with us?'}</p>
          <a className={styles.textLink} href="tel:01050773962">010-5077-3962</a>
        </div>
      </aside>
      <div>
        {FAQ_GROUPS.map((group, groupIndex) => (
          <section key={group.id} id={`faq-${group.id}`} className={styles.faqGroup} aria-labelledby={`faq-heading-${group.id}`}>
            <header className={styles.groupHeader}>
              <span className={styles.number} aria-hidden>{String(groupIndex + 1).padStart(2, '0')}</span>
              <h2 id={`faq-heading-${group.id}`} className={styles.subheading}>{group[locale]}</h2>
            </header>
            {group.items.map((index) => {
              const item = FAQ_ITEMS[index]
              return (
                <details key={`${locale}-${index}`} className={styles.question} open={index === 0}>
                  <summary>{item.question[locale]}<Plus strokeWidth={1.25} aria-hidden /></summary>
                  <div className={`${styles.answer} ${styles.body}`}>
                    {item.answer[locale].split('\n\n').map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
                  </div>
                </details>
              )
            })}
          </section>
        ))}
      </div>
    </div>
  )
}
