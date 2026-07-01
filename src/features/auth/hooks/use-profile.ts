import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useAuth } from '@/features/auth/hooks/use-auth'
import { profileApi } from '@/features/auth/api/profile-api'
import { queryKeys } from '@/lib/query/keys'
import type { TablesUpdate } from '@/lib/supabase/database.types'

export function useProfile() {
  const { user } = useAuth()

  return useQuery({
    queryKey: queryKeys.profile(user?.id),
    queryFn: () => profileApi.getProfile(user!.id),
    enabled: Boolean(user?.id),
  })
}

export function useUpdateProfile() {
  const { user } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (updates: TablesUpdate<'profiles'>) => profileApi.updateProfile(user!.id, updates),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.profile(user?.id), updated)
      toast.success('Profile updated')
    },
    onError: (error: Error) => {
      toast.error('Could not update profile', { description: error.message })
    },
  })
}
