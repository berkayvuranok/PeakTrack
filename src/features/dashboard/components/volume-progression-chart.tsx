import { LineChart as LineChartIcon } from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartTooltip } from '@/features/dashboard/components/chart-tooltip'
import { useVolumeProgression } from '@/features/dashboard/hooks/use-dashboard'

export function VolumeProgressionChart() {
  const { data, isPending } = useVolumeProgression()

  if (isPending) return <SkeletonCard chart />

  const points = data ?? []
  const hasData = points.some((point) => point.volume > 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Volume progression</CardTitle>
        <CardDescription>Total weight moved, last 8 weeks</CardDescription>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <EmptyState
            icon={LineChartIcon}
            title="No volume logged yet"
            description="Log sets with weight and reps to track your training volume over time."
            compact
            className="h-48 border-none"
          />
        ) : (
          <ResponsiveContainer width="100%" height={192}>
            <LineChart data={points} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--color-border)" />
              <XAxis
                dataKey="weekLabel"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: 'var(--color-muted-foreground)' }}
                width={40}
              />
              <Tooltip content={(props) => <ChartTooltip {...props} />} />
              <Line
                type="monotone"
                dataKey="volume"
                name="Volume"
                stroke="var(--color-chart-3)"
                strokeWidth={2}
                dot={{ r: 3, fill: 'var(--color-chart-3)' }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
