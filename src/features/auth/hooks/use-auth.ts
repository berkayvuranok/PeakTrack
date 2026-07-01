import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthContext } from '@/app/providers/auth-provider'
import { authApi, type SignInPayload, type SignUpPayload } from '@/features/auth/api/auth-api'

export function useAuth() {
  const { session, user, isLoading } = useAuthContext()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const signInMutation = useMutation({
    mutationFn: (payload: SignInPayload) => authApi.signIn(payload),
    onSuccess: () => {
      navigate('/dashboard', { replace: true })
    },
    onError: (error: Error) => {
      toast.error('Could not sign in', { description: error.message })
    },
  })

  const signUpMutation = useMutation({
    mutationFn: (payload: SignUpPayload) => authApi.signUp(payload),
    onSuccess: () => {
      toast.success('Account created', {
        description: 'Check your inbox to confirm your email, then sign in.',
      })
      navigate('/login', { replace: true })
    },
    onError: (error: Error) => {
      toast.error('Could not create account', { description: error.message })
    },
  })

  const signInWithGoogleMutation = useMutation({
    mutationFn: () => authApi.signInWithGoogle(),
    onError: (error: Error) => {
      toast.error('Google sign-in is not configured yet', { description: error.message })
    },
  })

  const signOutMutation = useMutation({
    mutationFn: () => authApi.signOut(),
    onSuccess: () => {
      queryClient.clear()
      navigate('/login', { replace: true })
    },
  })

  const sendPasswordResetMutation = useMutation({
    mutationFn: (email: string) => authApi.sendPasswordReset(email),
    onSuccess: () => {
      toast.success('Reset link sent', { description: 'Check your inbox for further instructions.' })
    },
    onError: (error: Error) => {
      toast.error('Could not send reset link', { description: error.message })
    },
  })

  const updatePasswordMutation = useMutation({
    mutationFn: (password: string) => authApi.updatePassword(password),
    onSuccess: () => {
      toast.success('Password updated', { description: 'You can now sign in with your new password.' })
      navigate('/login', { replace: true })
    },
    onError: (error: Error) => {
      toast.error('Could not update password', { description: error.message })
    },
  })

  return {
    session,
    user,
    isAuthenticated: Boolean(session),
    isLoading,
    signIn: signInMutation.mutateAsync,
    isSigningIn: signInMutation.isPending,
    signUp: signUpMutation.mutateAsync,
    isSigningUp: signUpMutation.isPending,
    signInWithGoogle: signInWithGoogleMutation.mutateAsync,
    isSigningInWithGoogle: signInWithGoogleMutation.isPending,
    signOut: signOutMutation.mutateAsync,
    isSigningOut: signOutMutation.isPending,
    sendPasswordReset: sendPasswordResetMutation.mutateAsync,
    isSendingPasswordReset: sendPasswordResetMutation.isPending,
    updatePassword: updatePasswordMutation.mutateAsync,
    isUpdatingPassword: updatePasswordMutation.isPending,
  }
}
