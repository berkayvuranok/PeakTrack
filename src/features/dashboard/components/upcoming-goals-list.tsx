import { format } from 'date-fns'
import { Plus, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

import { EmptyState } from '@/components/shared/empty-state'
import { SkeletonCard } from '@/components/shared/skeleton-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useUpcomingGoals } from '@/features/dashboard/hooks/use-dashboard'

export function UpcomingGoalsList() {
  const { data, isPending } = useUpcomingGoals()

  if (isPending) return <SkeletonCard className="h-full" />

  const goals = data ?? []

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Upcoming goals</CardTitle>
        <CardDescription>Targets you&apos;re working toward</CardDescription>
      </CardHeader>
      <CardContent>
        {goals.length === 0 ? (
          <EmptyState
            icon={Target}
            title="No active goals"
            description="Set a target weight, lift or streak to stay motivated."
            compact
            className="border-none py-6"
            action={
              <Button size="sm" variant="outline" asChild>
                <Link to="/goals">
                  <Plus className="size-3.5" />
                  Create a goal
                </Link>
              </Button>
            }
          />
        ) : (
          <ul className="space-y-4">
            {goals.map((goal) => (
              <li key={goal.id}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{goal.title}</p>
                  {goal.targetDate && (
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {format(new Date(goal.targetDate), 'MMM d')}
                    </span>
                  )}
                </div>
                {goal.progressPct !== null ? (
                  <>
                    <Progress value={goal.progressPct} />
                    <p className="mt-1 text-xs text-muted-foreground">
                      {goal.currentValue ?? 0}
                      {goal.unit} of {goal.targetValue}
                      {goal.unit} · {goal.progressPct}%
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">In progress</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
