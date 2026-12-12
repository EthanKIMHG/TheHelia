import Image from 'next/image'

import styles from '@/components/ui/EditorialPages.module.css'

type EditorialHeroProps = {
  title: string
  copy?: string
  imageSrc: string
  imageAlt: string
  portrait?: boolean
  edition: string
}

export function EditorialHero({ title, copy, imageSrc, imageAlt, edition, portrait }: EditorialHeroProps): React.JSX.Element {
  return (
    <header className={styles.hero}>
      <div className={styles.heroText}>
        <p className={styles.label}>THE HELIA · {edition}</p>
        <h1 className={`${styles.title} ${styles.heroTitle}`}>{title}</h1>
        <div className={styles.heroRule} aria-hidden />
        {copy && <p className={styles.body}>{copy}</p>}
      </div>
      <div>
        <div className={styles.heroImage}>
          <Image src={imageSrc} alt={imageAlt} fill priority unoptimized={portrait} quality={91}
            sizes={portrait
              ? '(min-width: 1216px) 544px, (min-width: 768px) 46vw, calc(100vw - 48px)'
              : '(min-width: 1216px) 1020px, (min-width: 768px) 86vw, 120vw'}
            style={portrait ? { objectPosition: '50% 68%' } : undefined}
          />
        </div>
        <div className={styles.heroFooter}><span>THE HELIA</span><span>{edition}</span></div>
      </div>
    </header>
  )
}
