import { Menu, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { primaryNavItems, secondaryNavItems } from '@/app/layout/nav-config'
import { UserMenu } from '@/app/layout/user-menu'

interface TopbarProps {
  onOpenCommandPalette: () => void
  onOpenMobileNav: () => void
}

function usePageTitle() {
  const { pathname } = useLocation()
  const match = [...primaryNavItems, ...secondaryNavItems].find((item) =>
    pathname.startsWith(item.href),
  )
  return match?.label ?? 'StrengthOS'
}

export function Topbar({ onOpenCommandPalette, onOpenMobileNav }: TopbarProps) {
  const title = usePageTitle()

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-md sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenMobileNav}
        aria-label="Open navigation"
      >
        <Menu className="size-5" />
      </Button>

      <h1 className="min-w-0 truncate text-sm font-semibold tracking-tight">{title}</h1>

      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          className="hidden h-9 w-64 items-center justify-between gap-2 px-3 text-muted-foreground sm:flex"
          onClick={onOpenCommandPalette}
        >
          <span className="flex items-center gap-2 text-sm">
            <Search className="size-4" />
            Search...
          </span>
          <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            ⌘K
          </kbd>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden"
          onClick={onOpenCommandPalette}
          aria-label="Search"
        >
          <Search className="size-5" />
        </Button>

        <UserMenu />
      </div>
    </header>
  )
}
