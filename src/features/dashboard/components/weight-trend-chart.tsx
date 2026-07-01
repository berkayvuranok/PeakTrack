import { format } from 'date-fns'
import { Scale } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartTooltip } from '@/features/dashboard/components/chart-tooltip'
import { useWeightTrend } from '@/features/dashboard/hooks/use-dashboard'

export function WeightTrendChart() {
  const { data, isPending } = useWeightTrend()

  if (isPending) return <SkeletonCard chart />

  const points = (data ?? []).map((point) => ({
    ...point,
    label: format(new Date(point.date), 'MMM d'),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Body weight trend</CardTitle>
        <CardDescription>Last 90 days</CardDescription>
      </CardHeader>
      <CardContent>
        {points.length === 0 ? (
          <EmptyState
            icon={Scale}
            title="No weight logs yet"
            description="Log your body weight to see your trend line take shape here."
            compact
            className="h-48 border-none"
          />
        ) : (
          <ResponsiveContainer width="100%" height={192}>
            <AreaChart data={points} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="var(--color-border)" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                domain={['dataMin - 2', 'dataMax + 2']}
                width={32}
              />
              <Tooltip content={(props) => <ChartTooltip {...props} />} />
              <Area
                type="monotone"
                dataKey="weight"
                name="Weight"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                fill="url(#weightFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
