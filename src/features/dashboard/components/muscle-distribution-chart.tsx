import { PieChart as PieChartIcon } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartTooltip } from '@/features/dashboard/components/chart-tooltip'
import { useMuscleDistribution } from '@/features/dashboard/hooks/use-dashboard'

const COLORS = [
  'var(--color-chart-1)',
  'var(--color-chart-2)',
  'var(--color-chart-3)',
  'var(--color-chart-4)',
  'var(--color-chart-5)',
]

function formatMuscleGroup(value: string) {
  return value
    .split('_')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ')
}

export function MuscleDistributionChart() {
  const { data, isPending } = useMuscleDistribution()

  if (isPending) return <SkeletonCard chart />

  const points = (data ?? []).map((point) => ({
    name: formatMuscleGroup(point.muscleGroup),
    value: point.sets,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Muscle group distribution</CardTitle>
        <CardDescription>Sets logged in the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        {points.length === 0 ? (
          <EmptyState
            icon={PieChartIcon}
            title="No sets logged yet"
            description="Once you log workouts, we'll break down your training by muscle group."
            compact
            className="h-48 border-none"
          />
        ) : (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={192}>
              <PieChart>
                <Pie
                  data={points}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {points.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={(props) => <ChartTooltip {...props} />} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="flex-1 space-y-1.5">
              {points.slice(0, 6).map((entry, index) => (
                <li key={entry.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="truncate text-muted-foreground">{entry.name}</span>
                  <span className="ml-auto font-medium text-foreground">{entry.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
