import {
  addWeeks,
  differenceInCalendarDays,
  format,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from 'date-fns'

import { supabase } from '@/lib/supabase/client'
import type {
  DashboardSummary,
  MuscleDistributionPoint,
  RecentWorkoutItem,
  UpcomingGoalItem,
  VolumeProgressionPoint,
  WeightTrendPoint,
  WorkoutFrequencyPoint,
} from '@/features/dashboard/types'

const WEEK_STARTS_ON = 1 // Monday

async function getSessionsSince(userId: string, sinceIso: string) {
  const { data, error } = await supabase
    .from('workout_sessions')
    .select('id, started_at, duration_seconds, calories_burned')
    .eq('profile_id', userId)
    .gte('started_at', sinceIso)
    .order('started_at', { ascending: true })
  if (error) throw error
  return data
}

export const dashboardApi = {
  async getSummary(userId: string): Promise<DashboardSummary> {
    const now = new Date()
    const weekStart = startOfWeek(now, { weekStartsOn: WEEK_STARTS_ON })
    const monthStart = startOfMonth(now)
    const prevMonthStart = startOfMonth(subMonths(now, 1))
    const lookbackStart = subDays(now, 90)

    const [sessions, prCountResult, weeklyGoalResult] = await Promise.all([
      getSessionsSince(userId, lookbackStart.toISOString()),
      supabase
        .from('personal_records')
        .select('id', { count: 'exact', head: true })
        .eq('profile_id', userId),
      supabase
        .from('goals')
        .select('target_value')
        .eq('profile_id', userId)
        .eq('goal_type', 'weekly_training')
        .eq('status', 'active')
        .maybeSingle(),
    ])

    if (prCountResult.error) throw prCountResult.error
    if (weeklyGoalResult.error && weeklyGoalResult.error.code !== 'PGRST116') {
      throw weeklyGoalResult.error
    }

    const weeklySessions = sessions.filter((s) => new Date(s.started_at) >= weekStart)
    const monthlySessions = sessions.filter((s) => new Date(s.started_at) >= monthStart)
    const prevMonthlySessions = sessions.filter(
      (s) => new Date(s.started_at) >= prevMonthStart && new Date(s.started_at) < monthStart,
    )

    const monthlyWorkoutsChangePct =
      prevMonthlySessions.length > 0
        ? Math.round(
            ((monthlySessions.length - prevMonthlySessions.length) / prevMonthlySessions.length) * 100,
          )
        : monthlySessions.length > 0
          ? 100
          : null

    const totalTrainingMinutesWeek = Math.round(
      weeklySessions.reduce((sum, s) => sum + (s.duration_seconds ?? 0), 0) / 60,
    )
    const caloriesBurnedWeek = weeklySessions.reduce((sum, s) => sum + (s.calories_burned ?? 0), 0)

    // Distinct trained days, most recent first, to compute the current streak.
    const trainedDays = Array.from(
      new Set(sessions.map((s) => format(new Date(s.started_at), 'yyyy-MM-dd'))),
    )
      .map((d) => new Date(d))
      .sort((a, b) => b.getTime() - a.getTime())

    let currentStreakDays = 0
    if (trainedDays.length > 0) {
      const mostRecentGapDays = differenceInCalendarDays(now, trainedDays[0])
      if (mostRecentGapDays <= 1) {
        currentStreakDays = 1
        for (let i = 1; i < trainedDays.length; i++) {
          const gap = differenceInCalendarDays(trainedDays[i - 1], trainedDays[i])
          if (gap === 1) currentStreakDays++
          else break
        }
      }
    }

    const weeksInLookback = 90 / 7
    const workoutFrequencyPerWeek = Number((sessions.length / weeksInLookback).toFixed(1))

    return {
      weeklyWorkouts: weeklySessions.length,
      weeklyWorkoutsGoal: weeklyGoalResult.data?.target_value ?? null,
      monthlyWorkouts: monthlySessions.length,
      monthlyWorkoutsChangePct,
      workoutFrequencyPerWeek,
      totalTrainingMinutesWeek,
      caloriesBurnedWeek,
      currentStreakDays,
      personalRecordsCount: prCountResult.count ?? 0,
    }
  },

  async getWeightTrend(userId: string, days = 90): Promise<WeightTrendPoint[]> {
    const since = subDays(new Date(), days)
    const { data, error } = await supabase
      .from('measurements')
      .select('measured_at, weight')
      .eq('profile_id', userId)
      .not('weight', 'is', null)
      .gte('measured_at', format(since, 'yyyy-MM-dd'))
      .order('measured_at', { ascending: true })
    if (error) throw error
    return data
      .filter((row): row is { measured_at: string; weight: number } => row.weight !== null)
      .map((row) => ({ date: row.measured_at, weight: row.weight }))
  },

  async getWorkoutFrequency(userId: string, weeks = 8): Promise<WorkoutFrequencyPoint[]> {
    const firstWeekStart = startOfWeek(subDays(new Date(), (weeks - 1) * 7), {
      weekStartsOn: WEEK_STARTS_ON,
    })
    const sessions = await getSessionsSince(userId, firstWeekStart.toISOString())

    const buckets = Array.from({ length: weeks }, (_, i) => {
      const weekStart = addWeeks(firstWeekStart, i)
      return { weekStart, weekLabel: format(weekStart, 'MMM d'), count: 0 }
    })

    for (const session of sessions) {
      const sessionDate = new Date(session.started_at)
      const bucket = buckets.find(
        (b, idx) => sessionDate >= b.weekStart && (idx === buckets.length - 1 || sessionDate < buckets[idx + 1].weekStart),
      )
      if (bucket) bucket.count += 1
    }

    return buckets.map(({ weekLabel, count }) => ({ weekLabel, count }))
  },

  async getVolumeProgression(userId: string, weeks = 8): Promise<VolumeProgressionPoint[]> {
    const firstWeekStart = startOfWeek(subDays(new Date(), (weeks - 1) * 7), {
      weekStartsOn: WEEK_STARTS_ON,
    })
    const sessions = await getSessionsSince(userId, firstWeekStart.toISOString())

    const buckets = Array.from({ length: weeks }, (_, i) => {
      const weekStart = addWeeks(firstWeekStart, i)
      return { weekStart, weekLabel: format(weekStart, 'MMM d'), volume: 0 }
    })

    if (sessions.length === 0) {
      return buckets.map(({ weekLabel, volume }) => ({ weekLabel, volume }))
    }

    const sessionIds = sessions.map((s) => s.id)
    const sessionDateById = new Map(sessions.map((s) => [s.id, new Date(s.started_at)]))

    const { data: sets, error } = await supabase
      .from('sets')
      .select('workout_session_id, weight, reps, is_warmup')
      .in('workout_session_id', sessionIds)
      .eq('is_warmup', false)
    if (error) throw error

    for (const set of sets) {
      const sessionDate = sessionDateById.get(set.workout_session_id)
      if (!sessionDate) continue
      const bucket = buckets.find(
        (b, idx) =>
          sessionDate >= b.weekStart && (idx === buckets.length - 1 || sessionDate < buckets[idx + 1].weekStart),
      )
      if (bucket) bucket.volume += (set.weight ?? 0) * (set.reps ?? 0)
    }

    return buckets.map(({ weekLabel, volume }) => ({ weekLabel, volume: Math.round(volume) }))
  },

  async getMuscleDistribution(userId: string, days = 30): Promise<MuscleDistributionPoint[]> {
    const since = subDays(new Date(), days)
    const sessions = await getSessionsSince(userId, since.toISOString())
    if (sessions.length === 0) return []

    const { data, error } = await supabase
      .from('sets')
      .select('exercise_id, exercises(muscle_group)')
      .in(
        'workout_session_id',
        sessions.map((s) => s.id),
      )
    if (error) throw error

    const counts = new Map<string, number>()
    for (const row of data) {
      const muscleGroup = (row.exercises as { muscle_group: string } | null)?.muscle_group ?? 'other'
      counts.set(muscleGroup, (counts.get(muscleGroup) ?? 0) + 1)
    }

    return Array.from(counts.entries())
      .map(([muscleGroup, sets]) => ({ muscleGroup, sets }))
      .sort((a, b) => b.sets - a.sets)
  },

  async getRecentWorkouts(userId: string, limit = 5): Promise<RecentWorkoutItem[]> {
    const { data: sessions, error } = await supabase
      .from('workout_sessions')
      .select('id, name, started_at, duration_seconds')
      .eq('profile_id', userId)
      .order('started_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    if (sessions.length === 0) return []

    const { data: sets, error: setsError } = await supabase
      .from('sets')
      .select('workout_session_id, workout_exercise_id')
      .in(
        'workout_session_id',
        sessions.map((s) => s.id),
      )
    if (setsError) throw setsError

    return sessions.map((session) => {
      const sessionSets = sets.filter((s) => s.workout_session_id === session.id)
      const exerciseCount = new Set(sessionSets.map((s) => s.workout_exercise_id)).size
      return {
        id: session.id,
        name: session.name ?? 'Workout session',
        startedAt: session.started_at,
        durationSeconds: session.duration_seconds,
        exerciseCount,
        setCount: sessionSets.length,
      }
    })
  },

  async getUpcomingGoals(userId: string, limit = 5): Promise<UpcomingGoalItem[]> {
    const { data, error } = await supabase
      .from('goals')
      .select('id, title, goal_type, target_value, current_value, unit, target_date')
      .eq('profile_id', userId)
      .eq('status', 'active')
      .order('target_date', { ascending: true, nullsFirst: false })
      .limit(limit)
    if (error) throw error

    return data.map((goal) => ({
      id: goal.id,
      title: goal.title,
      goalType: goal.goal_type,
      targetValue: goal.target_value,
      currentValue: goal.current_value,
      unit: goal.unit,
      targetDate: goal.target_date,
      progressPct:
        goal.target_value && goal.target_value > 0
          ? Math.min(100, Math.round(((goal.current_value ?? 0) / goal.target_value) * 100))
          : null,
    }))
  },
}
