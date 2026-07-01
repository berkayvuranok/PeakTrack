import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { TrendingDown, TrendingUp } from 'lucide-react'

import { AnimatedCounter } from '@/components/shared/animated-counter'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  deltaPct?: number | null | undefined
  caption?: string
}

export function StatCard({
  icon: Icon,
  label,
  value,
  decimals = 0,
  prefix,
  suffix,
  deltaPct,
  caption,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
    >
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader className="flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle className="text-xs font-medium text-muted-foreground">{label}</CardTitle>
          <div className="flex size-7 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-3.5" strokeWidth={2} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight tabular-nums">
              <AnimatedCounter value={value} decimals={decimals} prefix={prefix} suffix={suffix} />
            </span>
            {typeof deltaPct === 'number' && (
              <span
                className={cn(
                  'flex items-center gap-0.5 text-xs font-medium',
                  deltaPct >= 0 ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {deltaPct >= 0 ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                {Math.abs(deltaPct)}%
              </span>
            )}
          </div>
          {caption && <p className="mt-1 text-xs text-muted-foreground">{caption}</p>}
        </CardContent>
      </Card>
    </motion.div>
  )
}
