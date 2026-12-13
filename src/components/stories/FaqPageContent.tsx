'use client'

import { Plus } from 'lucide-react'

import { useContent } from '@/context/content'
import { topics } from '@/lib/cms/content'
import styles from '@/components/ui/EditorialPages.module.css'
import { useOptionalThemeLocale } from '@/context/theme-locale-context'

export function FaqPageContent(): React.JSX.Element {
  const { copy: { faq, faqTitles }, contact } = useContent()
  const groups = topics.filter(group => faq.some(q => q.group === group.id))
  const context = useOptionalThemeLocale()
  const locale = context?.locale ?? 'ko'
  const isKo = locale === 'ko'

  return (
    <div className={`${styles.content} ${styles.faqLayout}`}>
      <aside className={styles.aside}>
        <h2 className={styles.label}>{isKo ? '질문 주제' : 'Browse by topic'}</h2>
        <nav className={styles.index} aria-label={isKo ? '질문 주제' : 'Question topics'}>
          {groups.map((group, index) => (
            <a key={group.id} href={`#faq-${group.id}`}><span>{faqTitles[group.id]}</span><span aria-hidden>{String(index + 1).padStart(2, '0')}</span></a>
          ))}
        </nav>
        <div className={styles.faqContact}>
          <p className={styles.body}>{isKo ? '조금 더 자세한 상담이 필요하신가요?' : 'Would you like to talk with us?'}</p>
          <a className={styles.textLink} href={`tel:${contact.phone}`}>{contact.phone}</a>
        </div>
      </aside>
      <div>
        {groups.map((group, groupIndex) => (
          <section key={group.id} id={`faq-${group.id}`} className={styles.faqGroup} aria-labelledby={`faq-heading-${group.id}`}>
            <header className={styles.groupHeader}>
              <span className={styles.number} aria-hidden>{String(groupIndex + 1).padStart(2, '0')}</span>
              <h2 id={`faq-heading-${group.id}`} className={styles.subheading}>{faqTitles[group.id]}</h2>
            </header>
            {faq.filter(q => q.group === group.id).map((item, index) => {
              return (
                <details key={item.id} className={styles.question} open={groupIndex === 0 && index === 0}>
                  <summary>{item.question}<Plus strokeWidth={1.25} aria-hidden /></summary>
                  <div className={`${styles.answer} ${styles.body}`}>
                    {item.answer.split('\n\n').map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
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
