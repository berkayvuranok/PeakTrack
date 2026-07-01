export interface DashboardSummary {
  weeklyWorkouts: number
  weeklyWorkoutsGoal: number | null
  monthlyWorkouts: number
  monthlyWorkoutsChangePct: number | null
  workoutFrequencyPerWeek: number
  totalTrainingMinutesWeek: number
  caloriesBurnedWeek: number
  currentStreakDays: number
  personalRecordsCount: number
}

export interface WeightTrendPoint {
  date: string
  weight: number
}

export interface WorkoutFrequencyPoint {
  weekLabel: string
  count: number
}

export interface MuscleDistributionPoint {
  muscleGroup: string
  sets: number
}

export interface VolumeProgressionPoint {
  weekLabel: string
  volume: number
}

export interface RecentWorkoutItem {
  id: string
  name: string
  startedAt: string
  durationSeconds: number | null
  exerciseCount: number
  setCount: number
}

export interface UpcomingGoalItem {
  id: string
  title: string
  goalType: string
  targetValue: number | null
  currentValue: number | null
  unit: string | null
  targetDate: string | null
  progressPct: number | null
}
