import { useSiteMotion } from '@/components/common/SiteMotion'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

type Props = {
  src: string
  alt: string
  sizes: string
  className?: string
  objectPosition?: string
  quality?: number
  priority?: boolean
  eager?: boolean
  zoom?: boolean
  unoptimized?: boolean
}

// Keep the last complete frame underneath the incoming photograph until it is decoded.
export function LandingPhoto(props: Props) {
  const [visible, setVisible] = useState(props.src)
  const sources = visible === props.src ? [visible] : [visible, props.src]

  return sources.map(src => (
    <PhotoLayer key={src} {...props} src={src} current={src === props.src}
      base={src === visible} onShown={() => setVisible(src)} />
  ))
}

function PhotoLayer({
  src, alt, sizes, className, objectPosition, quality = 88, priority, eager, zoom, unoptimized, current, base, onShown,
}: Props & { current: boolean; base: boolean; onShown: () => void }) {
  const { reduced, duration } = useSiteMotion()
  const [decoded, setDecoded] = useState(false)
  const show = base || decoded
  return (
    <motion.div className={className} aria-hidden={!current}
      initial={false}
      variants={{
        waiting: { opacity: 0, scale: zoom && !reduced ? 1.035 : 1 },
        visible: { opacity: 1, scale: 1 },
      }}
      animate={show ? 'visible' : 'waiting'}
      transition={{ duration: duration(.68), ease: [.22, .61, .36, 1] }}
      onAnimationComplete={state => {
        if (state === 'visible' && !base && current && decoded) onShown()
      }}>
      <Image src={src} alt={current ? alt : ''} fill sizes={sizes} quality={quality} unoptimized={unoptimized}
        style={{ objectPosition }} draggable={false} priority={priority && current} loading={eager || !base ? 'eager' : undefined}
        onLoad={() => setDecoded(true)} />
    </motion.div>
  )
}
