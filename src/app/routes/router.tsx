import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom'

import { AppShell } from '@/app/layout/app-shell'
import { AuthLayout } from '@/app/layout/auth-layout'
import { FullPageSpinner } from '@/components/shared/full-page-spinner'
import { ProtectedRoute, PublicOnlyRoute } from '@/features/auth/components/protected-route'

export const router = createBrowserRouter([
  {
    element: <Outlet />,
    hydrateFallbackElement: <FullPageSpinner />,
    children: [
      {
        path: '/',
        element: <Navigate to="/dashboard" replace />,
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              {
                path: '/login',
                lazy: async () => ({
                  Component: (await import('@/features/auth/pages/login-page')).default,
                }),
              },
              {
                path: '/signup',
                lazy: async () => ({
                  Component: (await import('@/features/auth/pages/signup-page')).default,
                }),
              },
              {
                path: '/forgot-password',
                lazy: async () => ({
                  Component: (await import('@/features/auth/pages/forgot-password-page')).default,
                }),
              },
              {
                path: '/reset-password',
                lazy: async () => ({
                  Component: (await import('@/features/auth/pages/reset-password-page')).default,
                }),
              },
            ],
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppShell />,
            children: [
              {
                path: '/dashboard',
                lazy: async () => ({
                  Component: (await import('@/features/dashboard/pages/dashboard-page')).default,
                }),
              },
              {
                path: '/workouts',
                lazy: async () => ({
                  Component: (await import('@/features/workouts/pages/workouts-page')).default,
                }),
              },
              {
                path: '/exercises',
                lazy: async () => ({
                  Component: (await import('@/features/exercises/pages/exercises-page')).default,
                }),
              },
              {
                path: '/progress',
                lazy: async () => ({
                  Component: (await import('@/features/progress/pages/progress-page')).default,
                }),
              },
              {
                path: '/goals',
                lazy: async () => ({
                  Component: (await import('@/features/goals/pages/goals-page')).default,
                }),
              },
              {
                path: '/calendar',
                lazy: async () => ({
                  Component: (await import('@/features/calendar/pages/calendar-page')).default,
                }),
              },
              {
                path: '/profile',
                lazy: async () => ({
                  Component: (await import('@/features/profile/pages/profile-page')).default,
                }),
              },
            ],
          },
        ],
      },
      {
        path: '*',
        lazy: async () => ({
          Component: (await import('@/app/routes/not-found-page')).default,
        }),
      },
    ],
  },
])
