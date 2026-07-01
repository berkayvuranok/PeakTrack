import { NavLink } from 'react-router-dom'

import { primaryNavItems } from '@/app/layout/nav-config'
import { cn } from '@/lib/utils'

const bottomNavItems = primaryNavItems.slice(0, 4)

export function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-stretch border-t border-border/60 bg-card/95 backdrop-blur-md lg:hidden">
      {bottomNavItems.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            cn(
              'flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors',
              isActive && 'text-foreground',
            )
          }
        >
          <item.icon className="size-5" strokeWidth={2} />
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
