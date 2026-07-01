import { Award, Calendar, Flame, Repeat, Timer, TrendingUp } from 'lucide-react'

import { SkeletonCard } from '@/components/shared/skeleton-card'
import { StatCard } from '@/features/dashboard/components/stat-card'
import { useDashboardSummary } from '@/features/dashboard/hooks/use-dashboard'

export function SummaryCards() {
  const { data, isPending } = useDashboardSummary()

  if (isPending) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  const summary = data!

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
      <StatCard
        icon={Calendar}
        label="This week"
        value={summary.weeklyWorkouts}
        suffix=" wk"
        caption={
          summary.weeklyWorkoutsGoal
            ? `Goal: ${summary.weeklyWorkoutsGoal} workouts/wk`
            : 'Workouts logged'
        }
      />
      <StatCard
        icon={TrendingUp}
        label="This month"
        value={summary.monthlyWorkouts}
        deltaPct={summary.monthlyWorkoutsChangePct ?? undefined}
        caption="vs. previous month"
      />
      <StatCard
        icon={Repeat}
        label="Frequency"
        value={summary.workoutFrequencyPerWeek}
        decimals={1}
        suffix="/wk"
        caption="90-day average"
      />
      <StatCard
        icon={Award}
        label="Personal records"
        value={summary.personalRecordsCount}
        caption="All-time bests"
      />
      <StatCard
        icon={Flame}
        label="Calories burned"
        value={summary.caloriesBurnedWeek}
        suffix=" kcal"
        caption="This week"
      />
      <StatCard
        icon={Timer}
        label="Training time"
        value={summary.totalTrainingMinutesWeek}
        suffix=" min"
        caption="This week"
      />
    </div>
  )
}
