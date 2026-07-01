import { motion } from 'framer-motion'
import { Dumbbell } from 'lucide-react'
import { Outlet } from 'react-router-dom'

import { RouteTransition } from '@/app/layout/route-transition'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-background px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/[0.06] blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-sm"
      >
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Dumbbell className="size-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">StrengthOS</h1>
            <p className="text-sm text-muted-foreground">Training, measured precisely.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-7 shadow-xl">
          <RouteTransition>
            <Outlet />
          </RouteTransition>
        </div>
      </motion.div>
    </div>
  )
}
