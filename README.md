<div align="center">

# StrengthOS

**A premium, black-and-white fitness progress tracking platform.**

Built as a modern SaaS-grade product — strict TypeScript, a feature-based architecture, a fully modeled Postgres schema with row-level security, and a minimal grayscale design system.

[![React](https://img.shields.io/badge/React-19-black?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-black?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-black?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-black?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%7C%20Auth%20%7C%20Storage-black?logo=supabase&logoColor=white)](https://supabase.com)
[![License](https://img.shields.io/badge/license-MIT-black)](#license)

</div>

---

## Contents

- [Overview](#overview)
- [Feature status](#feature-status)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Database schema](#database-schema)
- [Design system](#design-system)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Roadmap](#roadmap)

---

## Overview

StrengthOS is a fitness tracking web app for people who train seriously: workout planning, exercise logging (sets, reps, weight, RPE), body measurements, progress photos, personal records, and goal tracking — all wrapped in a dashboard-first, analytics-driven UI.

The product design intentionally avoids color as a crutch: a single grayscale palette (`oklch`-based), generous whitespace, soft shadows, and rounded geometry carry the entire visual language, with contrast and typography doing the work instead of accent colors.

```mermaid
flowchart LR
    U([Athlete]) --> UI[StrengthOS Web App]
    UI --> AUTH[Supabase Auth]
    UI --> DB[(Postgres + RLS)]
    UI --> STORE[Supabase Storage]
    UI --> RT[Realtime channels]
    AUTH --> DB
    RT --> DB
    STORE -. avatars / progress photos / exercise images .-> UI
```

## Feature status

| Area | Status | Details |
|---|---|---|
| **Auth** | ✅ Shipped | Email/password, Google OAuth button (UI-ready, awaiting provider credentials), forgot/reset password, persistent sessions, protected & public-only routes |
| **App shell** | ✅ Shipped | Collapsible sidebar, topbar, `⌘K` command palette, mobile drawer + bottom nav, skip-to-content link |
| **Dashboard** | ✅ Shipped | Animated summary cards, weight trend, workout frequency, volume progression, muscle-group distribution charts, recent workouts, upcoming goals |
| **Design system** | ✅ Shipped | Grayscale `oklch` palette, dark mode by default, Inter variable font, shadcn/ui primitives, Framer Motion micro-interactions |
| **Database** | ✅ Shipped | 12-table Postgres schema, RLS on every table, cascading deletes, generated BMI column, trigram search index |
| **Workout builder** | 🚧 Phase 2 | Plans, drag-reorder exercises, sets/reps/weight/RPE tracking, rest timer |
| **Exercise database** | 🚧 Phase 2 | Search, filters, favorites, instructions |
| **Progress tracking** | 🔜 Phase 3 | Measurements, BMI, progress photos, PR history, strength curves |
| **Goals** | 🔜 Phase 3 | Target weight / lift / streak goals with progress bars |
| **Calendar** | 🔜 Phase 3 | Interactive training calendar |
| **Profile & settings** | 🔜 Phase 3 | Avatar upload, units, notification & privacy preferences |

## Tech stack

| Layer | Choice |
|---|---|
| UI framework | React 19 + TypeScript (strict) |
| Build tool | Vite 8 (Rolldown), manual vendor chunking |
| Styling | Tailwind CSS v4, shadcn/ui (`new-york`, neutral base) |
| Animation | Framer Motion (page transitions, counters, hover states) |
| Routing | React Router v7 (data mode), lazy-loaded route modules |
| Server state | TanStack Query (caching, optimistic updates) |
| Forms | React Hook Form + Zod schemas |
| Charts | Recharts, themed grayscale |
| Backend | Supabase — Postgres, Auth, Storage, Realtime |
| Command palette | `cmdk` |
| Icons | Lucide |

## Architecture

Feature-based, with a thin app shell composing self-contained feature modules. Each feature owns its `api/` (Supabase calls), `hooks/` (TanStack Query wrappers), `components/`, and `pages/`.

```mermaid
flowchart TB
    subgraph App["src/app"]
        Providers["providers/ — Query, Auth, Motion, Tooltip"]
        Routes["routes/ — router.tsx (lazy routes)"]
        Layout["layout/ — AppShell, Sidebar, Topbar, CommandPalette"]
    end

    subgraph Features["src/features"]
        Auth["auth"]
        Dashboard["dashboard"]
        Workouts["workouts (phase 2)"]
        Exercises["exercises (phase 2)"]
        Progress["progress (phase 3)"]
        Goals["goals (phase 3)"]
        Calendar["calendar (phase 3)"]
        Profile["profile (phase 3)"]
    end

    subgraph Shared["src/lib + src/components"]
        Supabase["lib/supabase — client, types, storage helpers"]
        Query["lib/query — client, key factory"]
        UI["components/ui — shadcn primitives"]
        SharedUI["components/shared — EmptyState, PageHeader, Skeletons"]
    end

    App --> Features
    Features --> Shared
    Shared --> DB[(Supabase)]
```

Each API layer talks to Supabase directly through a typed client (`database.types.ts` generated from the live schema), so query results are type-safe end-to-end from Postgres column to React component prop.

## Database schema

All tables use `uuid` primary keys (`gen_random_uuid()`), `created_at`/`updated_at` timestamps, and **row-level security scoped to `auth.uid()`** on every table. Deletes cascade from parent to child (e.g. deleting a `workout_plan` removes its `workouts`, `workout_exercises`, etc.).

```mermaid
erDiagram
    profiles ||--o{ workout_plans : owns
    profiles ||--o{ workout_sessions : logs
    profiles ||--o{ measurements : tracks
    profiles ||--o{ progress_photos : uploads
    profiles ||--o{ goals : sets
    profiles ||--o{ personal_records : achieves
    profiles ||--o{ favorite_exercises : favorites
    profiles ||--o{ exercises : "creates (optional)"

    workout_plans ||--o{ workouts : contains
    workouts ||--o{ workout_exercises : contains
    workouts ||--o{ workout_sessions : "instantiated by (optional)"
    exercises ||--o{ workout_exercises : "used in"
    exercises ||--o{ favorite_exercises : favorited
    exercises ||--o{ sets : "logged for"
    exercises ||--o{ personal_records : "record for"
    exercises ||--o{ goals : "target (optional)"

    workout_exercises ||--o{ sets : "template for (optional)"
    workout_sessions ||--o{ sets : logs
    workout_sessions ||--o{ personal_records : "achieved in (optional)"

    profiles {
        uuid id PK "FK -> auth.users.id"
        text display_name
        text avatar_url
        enum units "kg | lbs"
        boolean notifications_enabled
        boolean privacy_public_profile
    }
    exercises {
        uuid id PK
        text name
        enum muscle_group
        enum equipment
        boolean is_public
        uuid created_by FK
    }
    workout_plans {
        uuid id PK
        uuid profile_id FK
        text name
    }
    workouts {
        uuid id PK
        uuid plan_id FK
        text name
        int order_index
    }
    workout_exercises {
        uuid id PK
        uuid workout_id FK
        uuid exercise_id FK
        int target_sets
        int target_reps
        numeric target_weight
    }
    workout_sessions {
        uuid id PK
        uuid profile_id FK
        uuid workout_id FK
        timestamptz started_at
        timestamptz completed_at
        int duration_seconds
    }
    sets {
        uuid id PK
        uuid workout_session_id FK
        uuid workout_exercise_id FK
        uuid exercise_id FK
        int set_number
        int reps
        numeric weight
        numeric rpe
        boolean is_warmup
    }
    personal_records {
        uuid id PK
        uuid profile_id FK
        uuid exercise_id FK
        enum record_type
        numeric value
        timestamptz achieved_at
    }
    favorite_exercises {
        uuid profile_id PK,FK
        uuid exercise_id PK,FK
    }
    measurements {
        uuid id PK
        uuid profile_id FK
        date measured_at
        numeric weight
        numeric body_fat_pct
        numeric bmi "generated column"
    }
    progress_photos {
        uuid id PK
        uuid profile_id FK
        text storage_path
        enum tag "front | side | back"
    }
    goals {
        uuid id PK
        uuid profile_id FK
        uuid exercise_id FK
        enum goal_type
        enum status
        numeric target_value
        numeric current_value
    }
```

**Notable modeling decisions:**

- `measurements.bmi` is a **Postgres generated column** (`weight / (height_cm / 100)^2`) — never computed client-side, always consistent.
- `favorite_exercises` uses a **composite primary key** `(profile_id, exercise_id)` — no surrogate id needed for a pure join table.
- `sets.workout_exercise_id` and `workout_sessions.workout_id` are **nullable**, so ad-hoc/freeform logging works without requiring a pre-built workout template.
- A trigram (`pg_trgm`) index on `exercises.name` powers fast fuzzy search for the exercise database.
- Supabase Storage buckets: `avatars` (public read), `progress-photos` (private, owner-only RLS), `exercise-images` (public read).
- Realtime replication is enabled on `workout_sessions` and `sets` for live cross-device session/rest-timer sync.

## Design system

- **Palette:** a single grayscale scale expressed as `oklch` CSS variables — no accent colors anywhere in the product.
- **Typography:** Inter Variable, self-hosted via `@fontsource-variable/inter`.
- **Radius:** consistent `14px` base radius across cards, inputs, and dialogs.
- **Motion:** Framer Motion for route transitions, animated counters, and hover elevation — all respecting `prefers-reduced-motion` via `MotionConfig`.
- **Mode:** dark by default (`class="dark"` on `<html>`), theme toggle deferred to profile settings in Phase 3.
- **States:** every data view ships with a skeleton loading state and a typographic (illustration-free) empty state.

## Project structure

```
src/
  app/
    providers/        # QueryClientProvider, AuthProvider, MotionConfig, TooltipProvider
    routes/            # router.tsx — lazy-loaded route tree
    layout/            # AppShell, Sidebar, Topbar, CommandPalette, MobileNav
  features/
    auth/              # login, signup, forgot/reset password, protected routes
    dashboard/         # summary cards, charts, recent activity widgets
    workouts/          # (phase 2)
    exercises/         # (phase 2)
    progress/          # (phase 3)
    goals/             # (phase 3)
    calendar/          # (phase 3)
    profile/           # (phase 3)
  components/
    ui/                # shadcn/ui primitives (button, card, dialog, drawer, ...)
    shared/            # EmptyState, PageHeader, AnimatedCounter, SkeletonCard, ConfirmDialog
  lib/
    supabase/          # client.ts, database.types.ts (generated), storage.ts
    query/             # queryClient, query key factory
    utils.ts
  hooks/               # useMediaQuery, useKeyboardShortcut, useDebounce
```

Each feature module follows the same internal shape: `api/` (Supabase calls) → `hooks/` (TanStack Query) → `components/` → `pages/`.

## Getting started

### Prerequisites

- Node.js ≥ 20
- A Supabase project (URL + publishable key)

### Setup

```bash
# install dependencies
npm install

# copy env template and fill in your Supabase project credentials
cp .env.example .env.local
```

`.env.local`:

```bash
VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
```

```bash
# start the dev server
npm run dev
```

The app runs at `http://localhost:5199`.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and produce an optimized production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run `oxlint` across the project |

## Roadmap

- [x] **Phase 1** — Scaffold, design system, full DB schema + RLS, auth, app shell, dashboard
- [ ] **Phase 2** — Workout plan builder (drag-reorder, sets/reps/weight/RPE, rest timer), exercise database UI
- [ ] **Phase 3** — Progress tracking (measurements, photos, PRs), goals, calendar, profile & settings

---

<div align="center">

Built with a focus on speed, clarity, and craft.

</div>
