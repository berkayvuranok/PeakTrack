import { formatDistanceToNow } from 'date-fns'
import { Dumbbell, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useRecentWorkouts } from '@/features/dashboard/hooks/use-dashboard'

function formatDuration(seconds: number | null) {
  if (!seconds) return null
  const minutes = Math.round(seconds / 60)
  return `${minutes} min`
}

export function RecentWorkoutsList() {
  const { data, isPending } = useRecentWorkouts()

  if (isPending) return <SkeletonCard className="h-full" />

  const workouts = data ?? []

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent workouts</CardTitle>
        <CardDescription>Your latest logged sessions</CardDescription>
      </CardHeader>
      <CardContent>
        {workouts.length === 0 ? (
          <EmptyState
            icon={Dumbbell}
            title="No workouts logged yet"
            description="Start your first session to see it show up here."
            compact
            className="border-none py-6"
            action={
              <Button size="sm" variant="outline" asChild>
                <Link to="/workouts">
                  <Plus className="size-3.5" />
                  Log a workout
                </Link>
              </Button>
            }
          />
        ) : (
          <ul className="divide-y divide-border/60">
            {workouts.map((workout) => (
              <li key={workout.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Dumbbell className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{workout.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(workout.startedAt), { addSuffix: true })}
                    {workout.exerciseCount > 0 && ` · ${workout.exerciseCount} exercises`}
                    {workout.setCount > 0 && ` · ${workout.setCount} sets`}
                  </p>
                </div>
                {formatDuration(workout.durationSeconds) && (
                  <span className="shrink-0 text-xs font-medium text-muted-foreground">
                    {formatDuration(workout.durationSeconds)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
