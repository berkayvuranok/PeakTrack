import { useInView, useMotionValue, useSpring } from 'framer-motion'
import * as React from 'react'

interface AnimatedCounterProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 28, stiffness: 90 })
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  React.useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, value, motionValue])

  React.useEffect(() => {
    return springValue.on('change', (latest) => {
      if (!ref.current) return
      ref.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`
    })
  }, [springValue, decimals, prefix, suffix])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  )
}
