import { CalendarRange } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartTooltip } from '@/features/dashboard/components/chart-tooltip'
import { useWorkoutFrequency } from '@/features/dashboard/hooks/use-dashboard'

export function WorkoutFrequencyChart() {
  const { data, isPending } = useWorkoutFrequency()

  if (isPending) return <SkeletonCard chart />

  const points = data ?? []
  const hasData = points.some((point) => point.count > 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Workout frequency</CardTitle>
        <CardDescription>Last 8 weeks</CardDescription>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <EmptyState
            icon={CalendarRange}
            title="No workouts yet"
            description="Complete a workout session and your weekly cadence will appear here."
            compact
            className="h-48 border-none"
          />
        ) : (
          <ResponsiveContainer width="100%" height={192}>
            <BarChart data={points} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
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
                allowDecimals={false}
                width={24}
              />
              <Tooltip
                content={(props) => <ChartTooltip {...props} />}
                cursor={{ fill: 'var(--color-accent)' }}
              />
              <Bar dataKey="count" name="Workouts" fill="var(--color-chart-2)" radius={[6, 6, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
