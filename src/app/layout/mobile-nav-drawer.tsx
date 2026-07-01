import { Dumbbell, LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { primaryNavItems, secondaryNavItems } from '@/app/layout/nav-config'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { cn } from '@/lib/utils'

interface MobileNavDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNavDrawer({ open, onOpenChange }: MobileNavDrawerProps) {
  const { signOut } = useAuth()

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction="left">
      <DrawerContent className="w-72">
        <DrawerHeader className="flex-row items-center gap-2.5 pb-4">
          <div className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Dumbbell className="size-4" strokeWidth={2.25} />
          </div>
          <DrawerTitle className="text-sm">StrengthOS</DrawerTitle>
        </DrawerHeader>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3">
          {[...primaryNavItems, ...secondaryNavItems].map((item) => (
            <DrawerClose key={item.href} asChild>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground',
                    isActive && 'bg-accent text-accent-foreground',
                  )
                }
              >
                <item.icon className="size-4 shrink-0" />
                {item.label}
              </NavLink>
            </DrawerClose>
          ))}
        </nav>

        <div className="border-t border-border/60 p-3">
          <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => signOut()}>
            <LogOut className="size-4" />
            Sign out
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
