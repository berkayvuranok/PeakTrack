import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { FullPageSpinner } from '@/components/shared/full-page-spinner'
import { useAuthContext } from '@/app/providers/auth-provider'

export function ProtectedRoute() {
  const { session, isLoading } = useAuthContext()
  const location = useLocation()

  if (isLoading) return <FullPageSpinner />

  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export function PublicOnlyRoute() {
  const { session, isLoading } = useAuthContext()

  if (isLoading) return <FullPageSpinner />

  if (session) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
