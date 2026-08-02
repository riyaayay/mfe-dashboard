# TaskFlow Analytics Dashboard

A Micro Frontend (MFE) style analytics dashboard built with **Next.js 14 (App Router)**, **Redux Toolkit**, and **Recharts**, meant to visualize data from the [TaskFlow API](../taskflow-api).

Practice project for a Gracenote/Nielsen-style frontend stack: React JS / Next.js, Micro Frontend architecture, state management, and dashboard/data-viz work.

## What "Micro Frontend style" means here

This isn't a full Webpack Module Federation setup (that needs multiple deployable apps), but it follows the same architectural discipline on a single codebase:

- Each dashboard panel (`TaskStatusChart`, `PriorityBreakdownChart`, `TaskTable`) is a **self-contained module** — it owns its own data selection (via `useAppSelector`) and rendering, and exposes nothing but a default component.
- The host shell (`DashboardShell.tsx`) doesn't know anything about a widget's internals — it just lazy-loads each one with `next/dynamic`, the same boundary a host app would use to load a remote module in real Module Federation.
- Widgets can be swapped, removed, or rebuilt independently without touching the shell or each other, which is the actual point of an MFE architecture (independent development/deployment), not just the tooling.

## Tech Stack

| Concern          | Choice                          |
|-------------------|----------------------------------|
| Framework          | Next.js 14 (App Router, TypeScript) |
| State management    | Redux Toolkit + React Redux        |
| Charts               | Recharts                            |
| Data                   | Mocked API route (`/api/tasks`), shaped like the TaskFlow API response |

## Project Structure

```
src/
├── app/
│   ├── api/tasks/route.ts     # Mock REST endpoint (swap for TaskFlow API in prod)
│   ├── dashboard/page.tsx      # Dashboard route
│   ├── layout.tsx               # Root layout + Redux provider
│   └── globals.css
├── components/
│   ├── DashboardShell.tsx      # Host shell — composes widgets as lazy-loaded modules
│   ├── StoreProvider.tsx        # Client-side Redux provider
│   └── widgets/
│       ├── StatCard.tsx
│       ├── TaskStatusChart.tsx
│       ├── PriorityBreakdownChart.tsx
│       └── TaskTable.tsx
├── store/
│   ├── store.ts
│   ├── tasksSlice.ts            # Async thunk + reducers for task state
│   └── hooks.ts                  # Typed useAppDispatch / useAppSelector
└── types/task.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` (redirects to `/dashboard`).

## Connecting to the real backend

The mock route at `src/app/api/tasks/route.ts` returns data shaped exactly like `TaskResponse` from the TaskFlow API. To point the dashboard at the real backend instead:

```ts
// src/app/api/tasks/route.ts
export async function GET() {
  const res = await fetch(`${process.env.TASKFLOW_API_URL}/api/tasks`, {
    headers: { Authorization: `Bearer ${process.env.TASKFLOW_API_TOKEN}` },
  });
  return NextResponse.json(await res.json());
}
```

## Build

```bash
npm run build
npm run start
```

## Notes on Design Choices

- **Redux over local state**: even though this demo has one data source, Redux Toolkit's async thunk pattern (`fetchTasks`) mirrors how a real dashboard would coordinate loading/error state across multiple independently-loaded widgets pulling from a shared store.
- **`next/dynamic` with `ssr: false`** for widgets: charts rely on browser-only APIs (Recharts measures container size on mount), so they're excluded from server rendering — the same tradeoff a real MFE remote would make.
- **Client-driven filtering**: the status filter in `TaskTable` filters in-memory rather than re-fetching, since the dataset is small; a production version with server-side pagination would move this into the fetch thunk.
