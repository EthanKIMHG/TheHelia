import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { Locale } from '../header/types'
import s from '../ui/DetailBody.module.css'
import { REVIEWS } from './reviews'

export function GuestReviewsPageContent({ locale }: { locale: Locale }) {
  const ko = locale === 'ko'
  return (
    <section className={s.journal}>
      <div className={s.rowTitle}>
        <h2>{ko ? '이용 후기' : 'Guest reviews'} <sup>{REVIEWS.length}</sup></h2>
        <p>{ko ? '블로그 후기의 요약입니다. 각 후기를 누르면 원문이 열립니다.' :
          'Summaries of guest blog posts. Select a story to read the original in Korean.'}</p>
      </div>
      {REVIEWS.map((review, index) => (
        <article key={review.id}>
          <a href={review.link} target="_blank" rel="noopener noreferrer">
            <div className={s.frame}>
              <Image src={review.thumbnail} priority={index === 0} fill sizes="(max-width: 760px) 88vw, 27vw" alt="" />
            </div>
            <div>
              <span>{review.category[locale]}　 /　 {review.date}</span>
              <h3>{review.headline[locale]}</h3>
              <p>{review.content[locale]}</p>
              <footer>{review.author[locale]}<span>{ko ? '원문 읽기' : 'Read post'} <ArrowUpRight /></span></footer>
            </div>
          </a>
        </article>
      ))}
    </section>
  )
}
