import { supabase } from '@/lib/supabase/client'
import type { Tables, TablesUpdate } from '@/lib/supabase/database.types'

export type Profile = Tables<'profiles'>

export const profileApi = {
  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
    if (error) throw error
    return data
  },

  async updateProfile(userId: string, updates: TablesUpdate<'profiles'>): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select('*')
      .single()
    if (error) throw error
    return data
  },
}
