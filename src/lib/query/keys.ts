export const queryKeys = {
  profile: (userId?: string) => ['profile', userId] as const,
  dashboard: {
    summary: (userId?: string) => ['dashboard', 'summary', userId] as const,
    weightTrend: (userId?: string, rangeDays?: number) =>
      ['dashboard', 'weight-trend', userId, rangeDays] as const,
    workoutFrequency: (userId?: string) => ['dashboard', 'workout-frequency', userId] as const,
    muscleDistribution: (userId?: string) =>
      ['dashboard', 'muscle-distribution', userId] as const,
    volumeProgression: (userId?: string) =>
      ['dashboard', 'volume-progression', userId] as const,
    recentWorkouts: (userId?: string) => ['dashboard', 'recent-workouts', userId] as const,
    upcomingGoals: (userId?: string) => ['dashboard', 'upcoming-goals', userId] as const,
  },
  exercises: {
    all: (filters?: Record<string, unknown>) => ['exercises', filters] as const,
    detail: (id: string) => ['exercises', 'detail', id] as const,
    favorites: (userId?: string) => ['exercises', 'favorites', userId] as const,
  },
  workoutPlans: {
    all: (userId?: string) => ['workout-plans', userId] as const,
    detail: (id: string) => ['workout-plans', 'detail', id] as const,
  },
  goals: {
    all: (userId?: string) => ['goals', userId] as const,
  },
  measurements: {
    all: (userId?: string) => ['measurements', userId] as const,
  },
}
