import * as React from 'react'
import { Outlet } from 'react-router-dom'

import { CommandPalette } from '@/app/layout/command-palette'
import { MobileBottomNav } from '@/app/layout/mobile-bottom-nav'
import { MobileNavDrawer } from '@/app/layout/mobile-nav-drawer'
import { RouteTransition } from '@/app/layout/route-transition'
import { Sidebar } from '@/app/layout/sidebar'
import { Topbar } from '@/app/layout/topbar'
import { useKeyboardShortcut } from '@/hooks/use-keyboard-shortcut'

export function AppShell() {
  const [collapsed, setCollapsed] = React.useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false)
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)

  useKeyboardShortcut({ key: 'k', metaOrCtrl: true }, () => setCommandPaletteOpen((open) => !open))

  return (
    <div className="flex min-h-svh w-full bg-background">
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50 focus-visible:rounded-lg focus-visible:bg-foreground focus-visible:px-3 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-background"
      >
        Skip to content
      </a>

      <Sidebar collapsed={collapsed} onToggleCollapsed={() => setCollapsed((value) => !value)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />

        <main id="main-content" className="flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
          <div className="mx-auto w-full max-w-7xl">
            <RouteTransition>
              <Outlet />
            </RouteTransition>
          </div>
        </main>
      </div>

      <MobileBottomNav />
      <MobileNavDrawer open={mobileNavOpen} onOpenChange={setMobileNavOpen} />
      <CommandPalette open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen} />
    </div>
  )
}
