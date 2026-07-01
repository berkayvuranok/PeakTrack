export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5'
  }
  public: {
    Tables: {
      exercises: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          equipment: Database['public']['Enums']['equipment_type']
          id: string
          image_url: string | null
          instructions: string | null
          is_public: boolean
          muscle_group: Database['public']['Enums']['muscle_group']
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment?: Database['public']['Enums']['equipment_type']
          id?: string
          image_url?: string | null
          instructions?: string | null
          is_public?: boolean
          muscle_group: Database['public']['Enums']['muscle_group']
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          equipment?: Database['public']['Enums']['equipment_type']
          id?: string
          image_url?: string | null
          instructions?: string | null
          is_public?: boolean
          muscle_group?: Database['public']['Enums']['muscle_group']
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'exercises_created_by_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      favorite_exercises: {
        Row: {
          created_at: string
          exercise_id: string
          profile_id: string
        }
        Insert: {
          created_at?: string
          exercise_id: string
          profile_id: string
        }
        Update: {
          created_at?: string
          exercise_id?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'favorite_exercises_exercise_id_fkey'
            columns: ['exercise_id']
            isOneToOne: false
            referencedRelation: 'exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'favorite_exercises_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      goals: {
        Row: {
          created_at: string
          current_value: number | null
          exercise_id: string | null
          goal_type: Database['public']['Enums']['goal_type']
          id: string
          profile_id: string
          status: Database['public']['Enums']['goal_status']
          target_date: string | null
          target_value: number | null
          title: string
          unit: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          current_value?: number | null
          exercise_id?: string | null
          goal_type: Database['public']['Enums']['goal_type']
          id?: string
          profile_id: string
          status?: Database['public']['Enums']['goal_status']
          target_date?: string | null
          target_value?: number | null
          title: string
          unit?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_value?: number | null
          exercise_id?: string | null
          goal_type?: Database['public']['Enums']['goal_type']
          id?: string
          profile_id?: string
          status?: Database['public']['Enums']['goal_status']
          target_date?: string | null
          target_value?: number | null
          title?: string
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'goals_exercise_id_fkey'
            columns: ['exercise_id']
            isOneToOne: false
            referencedRelation: 'exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'goals_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      measurements: {
        Row: {
          arms_cm: number | null
          bmi: number | null
          body_fat_pct: number | null
          calves_cm: number | null
          chest_cm: number | null
          created_at: string
          height_cm: number | null
          hips_cm: number | null
          id: string
          measured_at: string
          notes: string | null
          profile_id: string
          thighs_cm: number | null
          updated_at: string
          waist_cm: number | null
          weight: number | null
        }
        Insert: {
          arms_cm?: number | null
          bmi?: number | null
          body_fat_pct?: number | null
          calves_cm?: number | null
          chest_cm?: number | null
          created_at?: string
          height_cm?: number | null
          hips_cm?: number | null
          id?: string
          measured_at?: string
          notes?: string | null
          profile_id: string
          thighs_cm?: number | null
          updated_at?: string
          waist_cm?: number | null
          weight?: number | null
        }
        Update: {
          arms_cm?: number | null
          bmi?: number | null
          body_fat_pct?: number | null
          calves_cm?: number | null
          chest_cm?: number | null
          created_at?: string
          height_cm?: number | null
          hips_cm?: number | null
          id?: string
          measured_at?: string
          notes?: string | null
          profile_id?: string
          thighs_cm?: number | null
          updated_at?: string
          waist_cm?: number | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'measurements_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      personal_records: {
        Row: {
          achieved_at: string
          created_at: string
          exercise_id: string
          id: string
          profile_id: string
          record_type: Database['public']['Enums']['record_type']
          reps: number | null
          value: number
          workout_session_id: string | null
        }
        Insert: {
          achieved_at?: string
          created_at?: string
          exercise_id: string
          id?: string
          profile_id: string
          record_type?: Database['public']['Enums']['record_type']
          reps?: number | null
          value: number
          workout_session_id?: string | null
        }
        Update: {
          achieved_at?: string
          created_at?: string
          exercise_id?: string
          id?: string
          profile_id?: string
          record_type?: Database['public']['Enums']['record_type']
          reps?: number | null
          value?: number
          workout_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'personal_records_exercise_id_fkey'
            columns: ['exercise_id']
            isOneToOne: false
            referencedRelation: 'exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'personal_records_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'personal_records_workout_session_id_fkey'
            columns: ['workout_session_id']
            isOneToOne: false
            referencedRelation: 'workout_sessions'
            referencedColumns: ['id']
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          notifications_enabled: boolean
          privacy_public_profile: boolean
          theme: string
          units: Database['public']['Enums']['unit_system']
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          notifications_enabled?: boolean
          privacy_public_profile?: boolean
          theme?: string
          units?: Database['public']['Enums']['unit_system']
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          notifications_enabled?: boolean
          privacy_public_profile?: boolean
          theme?: string
          units?: Database['public']['Enums']['unit_system']
          updated_at?: string
        }
        Relationships: []
      }
      progress_photos: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          profile_id: string
          storage_path: string
          tag: Database['public']['Enums']['photo_tag']
          taken_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          profile_id: string
          storage_path: string
          tag?: Database['public']['Enums']['photo_tag']
          taken_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          profile_id?: string
          storage_path?: string
          tag?: Database['public']['Enums']['photo_tag']
          taken_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'progress_photos_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      sets: {
        Row: {
          completed_at: string | null
          created_at: string
          duration_seconds: number | null
          exercise_id: string
          id: string
          is_warmup: boolean
          reps: number | null
          rpe: number | null
          set_number: number
          updated_at: string
          weight: number | null
          workout_exercise_id: string | null
          workout_session_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          exercise_id: string
          id?: string
          is_warmup?: boolean
          reps?: number | null
          rpe?: number | null
          set_number?: number
          updated_at?: string
          weight?: number | null
          workout_exercise_id?: string | null
          workout_session_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          exercise_id?: string
          id?: string
          is_warmup?: boolean
          reps?: number | null
          rpe?: number | null
          set_number?: number
          updated_at?: string
          weight?: number | null
          workout_exercise_id?: string | null
          workout_session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'sets_exercise_id_fkey'
            columns: ['exercise_id']
            isOneToOne: false
            referencedRelation: 'exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sets_workout_exercise_id_fkey'
            columns: ['workout_exercise_id']
            isOneToOne: false
            referencedRelation: 'workout_exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sets_workout_session_id_fkey'
            columns: ['workout_session_id']
            isOneToOne: false
            referencedRelation: 'workout_sessions'
            referencedColumns: ['id']
          },
        ]
      }
      workout_exercises: {
        Row: {
          created_at: string
          exercise_id: string
          id: string
          notes: string | null
          order_index: number
          target_reps: number | null
          target_sets: number | null
          target_weight: number | null
          updated_at: string
          workout_id: string
        }
        Insert: {
          created_at?: string
          exercise_id: string
          id?: string
          notes?: string | null
          order_index?: number
          target_reps?: number | null
          target_sets?: number | null
          target_weight?: number | null
          updated_at?: string
          workout_id: string
        }
        Update: {
          created_at?: string
          exercise_id?: string
          id?: string
          notes?: string | null
          order_index?: number
          target_reps?: number | null
          target_sets?: number | null
          target_weight?: number | null
          updated_at?: string
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'workout_exercises_exercise_id_fkey'
            columns: ['exercise_id']
            isOneToOne: false
            referencedRelation: 'exercises'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'workout_exercises_workout_id_fkey'
            columns: ['workout_id']
            isOneToOne: false
            referencedRelation: 'workouts'
            referencedColumns: ['id']
          },
        ]
      }
      workout_plans: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          profile_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          profile_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          profile_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'workout_plans_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      workout_sessions: {
        Row: {
          calories_burned: number | null
          completed_at: string | null
          created_at: string
          duration_seconds: number | null
          id: string
          name: string | null
          notes: string | null
          profile_id: string
          started_at: string
          updated_at: string
          workout_id: string | null
        }
        Insert: {
          calories_burned?: number | null
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          name?: string | null
          notes?: string | null
          profile_id: string
          started_at?: string
          updated_at?: string
          workout_id?: string | null
        }
        Update: {
          calories_burned?: number | null
          completed_at?: string | null
          created_at?: string
          duration_seconds?: number | null
          id?: string
          name?: string | null
          notes?: string | null
          profile_id?: string
          started_at?: string
          updated_at?: string
          workout_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'workout_sessions_profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'workout_sessions_workout_id_fkey'
            columns: ['workout_id']
            isOneToOne: false
            referencedRelation: 'workouts'
            referencedColumns: ['id']
          },
        ]
      }
      workouts: {
        Row: {
          created_at: string
          id: string
          name: string
          notes: string | null
          order_index: number
          plan_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          order_index?: number
          plan_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          order_index?: number
          plan_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'workouts_plan_id_fkey'
            columns: ['plan_id']
            isOneToOne: false
            referencedRelation: 'workout_plans'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      equipment_type:
        | 'barbell'
        | 'dumbbell'
        | 'kettlebell'
        | 'machine'
        | 'cable'
        | 'bodyweight'
        | 'resistance_band'
        | 'other'
      goal_status: 'active' | 'completed' | 'abandoned'
      goal_type:
        | 'target_weight'
        | 'bench_press'
        | 'squat'
        | 'deadlift'
        | 'workout_streak'
        | 'weekly_training'
      muscle_group:
        | 'chest'
        | 'back'
        | 'shoulders'
        | 'biceps'
        | 'triceps'
        | 'forearms'
        | 'quads'
        | 'hamstrings'
        | 'glutes'
        | 'calves'
        | 'abs'
        | 'cardio'
        | 'full_body'
        | 'other'
      photo_tag: 'front' | 'side' | 'back'
      record_type: 'max_weight' | 'max_reps' | 'max_duration' | 'max_volume'
      unit_system: 'kg' | 'lbs'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database['public']

export type Tables<T extends keyof DefaultSchema['Tables']> = DefaultSchema['Tables'][T]['Row']
export type TablesInsert<T extends keyof DefaultSchema['Tables']> =
  DefaultSchema['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof DefaultSchema['Tables']> =
  DefaultSchema['Tables'][T]['Update']
export type EnumValues<T extends keyof DefaultSchema['Enums']> = DefaultSchema['Enums'][T]
