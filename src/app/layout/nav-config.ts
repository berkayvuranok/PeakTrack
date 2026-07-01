import {
  CalendarDays,
  Dumbbell,
  LayoutDashboard,
  ListChecks,
  Target,
  TrendingUp,
  User,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  shortcut?: string
}

export const primaryNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, shortcut: 'D' },
  { label: 'Workouts', href: '/workouts', icon: Dumbbell, shortcut: 'W' },
  { label: 'Exercises', href: '/exercises', icon: ListChecks, shortcut: 'E' },
  { label: 'Progress', href: '/progress', icon: TrendingUp, shortcut: 'P' },
  { label: 'Goals', href: '/goals', icon: Target, shortcut: 'G' },
  { label: 'Calendar', href: '/calendar', icon: CalendarDays, shortcut: 'C' },
]

export const secondaryNavItems: NavItem[] = [
  { label: 'Profile', href: '/profile', icon: User },
]
