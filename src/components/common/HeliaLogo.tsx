import Image from 'next/image'
import styles from './HeliaLogo.module.css'

type Props = {
  variant: 'wordmark' | 'symbol' | 'lightSymbol'
  className: string
  label?: string
}

export function HeliaLogo({ variant, className, label }: Props) {
  if (variant === 'wordmark') {
    return <span className={`${styles.wordmark} ${className}`}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={!label} />
  }
  const light = variant === 'lightSymbol'
  return (
    <span className={`${styles.symbol} ${className}`}>
      <Image src={light ? '/img/logo/page_logo_white.png' : '/img/logo/page_logo.png'}
        width={light ? 192 : 96} height={light ? 238 : 119} alt={label ?? ''} quality={96} />
    </span>
  )
}
