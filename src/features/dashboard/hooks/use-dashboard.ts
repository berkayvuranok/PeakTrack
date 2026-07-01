import { useQuery } from '@tanstack/react-query'

import { useAuth } from '@/features/auth/hooks/use-auth'
import { dashboardApi } from '@/features/dashboard/api/dashboard-api'
import { queryKeys } from '@/lib/query/keys'

export function useDashboardSummary() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.summary(user?.id),
    queryFn: () => dashboardApi.getSummary(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useWeightTrend(days = 90) {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.weightTrend(user?.id, days),
    queryFn: () => dashboardApi.getWeightTrend(user!.id, days),
    enabled: Boolean(user?.id),
  })
}

export function useWorkoutFrequency() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.workoutFrequency(user?.id),
    queryFn: () => dashboardApi.getWorkoutFrequency(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useMuscleDistribution() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.muscleDistribution(user?.id),
    queryFn: () => dashboardApi.getMuscleDistribution(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useVolumeProgression() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.volumeProgression(user?.id),
    queryFn: () => dashboardApi.getVolumeProgression(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useRecentWorkouts() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.recentWorkouts(user?.id),
    queryFn: () => dashboardApi.getRecentWorkouts(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useUpcomingGoals() {
  const { user } = useAuth()
  return useQuery({
    queryKey: queryKeys.dashboard.upcomingGoals(user?.id),
    queryFn: () => dashboardApi.getUpcomingGoals(user!.id),
    enabled: Boolean(user?.id),
  })
}
