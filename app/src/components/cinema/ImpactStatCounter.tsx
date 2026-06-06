import {
  motion,
  useMotionValueEvent,
  useSpring,
} from 'framer-motion'
import { useEffect, useState } from 'react'
import { lerp } from '../../lib/math'
import { Mono } from '../ui/Mono'

export type ImpactStatConfig = {
  to: number
  from?: number
  label: string
  format: 'number' | 'meters' | 'area' | 'year'
}

type ImpactStatCounterProps = {
  stat: ImpactStatConfig
  progress: number
  index: number
}

function targetValue(stat: ImpactStatConfig, progress: number) {
  const from = stat.from ?? (stat.format === 'year' ? 1980 : 0)
  return Math.round(lerp(from, stat.to, progress))
}

function StatDigits({
  value,
  format,
}: {
  value: number
  format: ImpactStatConfig['format']
}) {
  if (format === 'meters') {
    return (
      <>
        {value}
        <span className="text-[0.42em] font-medium text-gold">m</span>
      </>
    )
  }
  if (format === 'area') {
    return (
      <>
        {value}
        <span className="text-[0.38em] font-medium text-white">K</span>
        <span className="ml-0.5 text-[0.34em] font-medium text-gold">m²</span>
      </>
    )
  }
  return <>{value}</>
}

export function ImpactStatCounter({ stat, progress, index }: ImpactStatCounterProps) {
  const target = targetValue(stat, progress)
  const spring = useSpring(target, { stiffness: 100, damping: 24, mass: 0.5 })
  const [shown, setShown] = useState(0)

  useEffect(() => {
    spring.set(target)
  }, [target, spring])

  useMotionValueEvent(spring, 'change', (v) => {
    setShown(Math.round(v))
  })

  return (
    <motion.div
      className={`stat border-l border-[rgba(240,194,122,0.22)] px-[22px] ${index === 0 ? 'border-l-0' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={progress > 0.02 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="impact-counter-value relative border-y border-[rgba(240,194,122,0.22)] py-3">
        <motion.div
          className="flex items-baseline text-[clamp(30px,4.4vw,58px)] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums"
          key={shown}
          initial={{ scale: 1.04, filter: 'brightness(1.25)' }}
          animate={{ scale: 1, filter: 'brightness(1)' }}
          transition={{ duration: 0.12 }}
        >
          <StatDigits value={shown} format={stat.format} />
        </motion.div>
      </div>
      <Mono className="mt-3.5 block text-[10px] tracking-[0.16em] text-gold uppercase">
        {stat.label}
      </Mono>
    </motion.div>
  )
}
