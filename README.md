# Atlas — Modular AI Assistant & Command Center

Unified workspace for projects (GitHub), content, research, calendar, and finance with domain-specific AI agents.

## Setup

- **Install:** `npm install` (use `NODE_ENV=development npm install` if devDependencies are skipped).
- **Build:** `npm run build`
- **Lint:** `npm run lint`

## Stack

- React 18, React Router 6, Vite, TypeScript
- Tailwind CSS v3, design system (Atlas UI Guide)
- TanStack React Query, React Hook Form + Zod, Sonner, Recharts
- Path alias: `@/` → `src/`

## Structure

- `src/pages/` — Landing, Login, Signup, Dashboard, Projects, Content, Research, Calendar, Finance, Agent Builder, Settings, Help, Admin, 404/500
- `src/layouts/dashboard-layout.tsx` — Collapsible sidebar, global search, nested `/dashboard/*` routes
- `src/components/ui/` — Button, Card, Input, Label, Badge, Skeleton, Sheet
- `src/lib/api.ts` — `fetch`-based API helpers; `src/lib/utils.ts` — `cn()`
- `src/routes/index.tsx` — Route definitions
