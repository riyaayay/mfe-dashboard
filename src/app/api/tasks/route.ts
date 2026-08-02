import { NextResponse } from "next/server";
import type { Task } from "@/types/task";

// In a real deployment this route would proxy to the TaskFlow API
// (see ../taskflow-api) via fetch(`${process.env.TASKFLOW_API_URL}/api/tasks`,
// { headers: { Authorization: `Bearer ${token}` } }). Mocked here so the
// dashboard runs standalone without a backend dependency.
const MOCK_TASKS: Task[] = [
  { id: 1, title: "Design MFE shell routing", description: "Set up module boundaries between host and remotes", status: "DONE", priority: "HIGH", dueDate: "2026-07-20" },
  { id: 2, title: "Build analytics chart widgets", description: "Status + priority breakdown charts", status: "IN_PROGRESS", priority: "HIGH", dueDate: "2026-08-05" },
  { id: 3, title: "Wire Redux store to REST API", description: "Connect tasksSlice to /api/tasks", status: "IN_PROGRESS", priority: "MEDIUM", dueDate: "2026-08-06" },
  { id: 4, title: "Add loading + error states", description: "Handle async thunk lifecycle in UI", status: "TODO", priority: "MEDIUM", dueDate: "2026-08-10" },
  { id: 5, title: "Write component tests", description: "Cover StatCard and TaskTable rendering", status: "TODO", priority: "LOW", dueDate: "2026-08-14" },
  { id: 6, title: "Optimize bundle for MFE remotes", description: "Lazy-load widgets with next/dynamic", status: "DONE", priority: "MEDIUM", dueDate: "2026-07-28" },
  { id: 7, title: "Responsive layout pass", description: "Grid collapses to single column on mobile", status: "IN_PROGRESS", priority: "LOW", dueDate: "2026-08-09" },
  { id: 8, title: "Deploy preview environment", description: "Vercel preview for stakeholder review", status: "TODO", priority: "HIGH", dueDate: "2026-08-12" },
];

export async function GET() {
  // Simulate small network latency so loading states are visible
  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json(MOCK_TASKS);
}
