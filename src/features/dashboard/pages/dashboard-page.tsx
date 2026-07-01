import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageHeader } from '@/components/shared/page-header'
import { Button } from '@/components/ui/button'
import { useProfile } from '@/features/auth/hooks/use-profile'
import { MuscleDistributionChart } from '@/features/dashboard/components/muscle-distribution-chart'
import { RecentWorkoutsList } from '@/features/dashboard/components/recent-workouts-list'
import { SummaryCards } from '@/features/dashboard/components/summary-cards'
import { UpcomingGoalsList } from '@/features/dashboard/components/upcoming-goals-list'
import { VolumeProgressionChart } from '@/features/dashboard/components/volume-progression-chart'
import { WeightTrendChart } from '@/features/dashboard/components/weight-trend-chart'
import { WorkoutFrequencyChart } from '@/features/dashboard/components/workout-frequency-chart'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function DashboardPage() {
  const { data: profile } = useProfile()
  const firstName = profile?.display_name?.split(' ')[0]

  return (
    <div className="space-y-6">
      <PageHeader
        title={firstName ? `${getGreeting()}, ${firstName}` : getGreeting()}
        description="Here's how your training is tracking."
        actions={
          <Button asChild>
            <Link to="/workouts">
              <Plus className="size-4" />
              Log workout
            </Link>
          </Button>
        }
      />

      <SummaryCards />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <WeightTrendChart />
        <WorkoutFrequencyChart />
        <VolumeProgressionChart />
        <MuscleDistributionChart />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentWorkoutsList />
        <UpcomingGoalsList />
      </div>
    </div>
  )
}
