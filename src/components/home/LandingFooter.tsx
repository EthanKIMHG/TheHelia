import { HeliaLogo } from '@/components/common/HeliaLogo'
import { useContent } from '@/context/content'
import { TransitionLink as Link } from '@/components/common/TransitionLink'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import type { Locale } from '@/components/header/types'
import { FOOTER_CONTENT } from '@/components/footer/footer-data'
import s from './Retreat.module.css'

export function LandingFooter({ locale, onPolicy }: { locale: Locale; onPolicy: (label: string) => void }) {
  const { sections, copyright, contact: { biz } } = FOOTER_CONTENT[locale]
  const { contact, copy } = useContent()
  const ko = locale === 'ko'
  return (
    <div className={s.footer}>
      <div className={s.footHead}>
        <Link href={`/${locale}`} aria-label={ko ? '더헬리아 홈' : 'The Helia home'}>
          <HeliaLogo variant="lightSymbol" className={s.footerSymbol} />
        </Link>
        <a href="#top" aria-label={ko ? '맨 위로' : 'Back to top'}><ArrowUp size={24} strokeWidth={1.2} /></a>
      </div>
      <div className={s.footInfo}>
        <address>
          <a className={s.phone} href={`tel:${contact.phone.replaceAll('-', '')}`}>{contact.phone}</a>
          <Link href={`/${locale}/the-helia/location`}>{copy.address}, {copy.building} <ArrowUpRight size={15} aria-hidden /></Link>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={`https://www.instagram.com/${contact.instagram.slice(1)}/`} target="_blank" rel="noreferrer">
            {contact.instagram} <ArrowUpRight size={15} aria-hidden />
          </a>
        </address>
        <nav aria-label={ko ? '하단 메뉴' : 'Footer navigation'}>
          {sections.flatMap(section => section.items).map(item =>
            item.href && <Link key={item.href} href={item.href}>{item.label}</Link>
          )}
        </nav>
      </div>
      <div className={s.legal}>
        <span>{copyright}</span>
        <span>{ko ? '사업자등록번호' : 'Business registration'} {biz}</span>
        <div>
          {sections.flatMap(section => section.items).map(item =>
            !item.href && <button key={item.label} onClick={() => onPolicy(item.label)}>{item.label}</button>
          )}
        </div>
      </div>
    </div>
  )
}
