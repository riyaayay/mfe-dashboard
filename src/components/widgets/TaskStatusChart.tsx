"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useAppSelector } from "@/store/hooks";
import type { TaskStatus } from "@/types/task";

const STATUS_ORDER: TaskStatus[] = ["TODO", "IN_PROGRESS", "DONE"];
const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};
const STATUS_COLORS: Record<TaskStatus, string> = {
  TODO: "#94A3B8",
  IN_PROGRESS: "#3B5BFD",
  DONE: "#16A34A",
};

// This module owns its own data selection and rendering — in a true
// Module Federation setup this file (and its imports) would be the
// entire remote bundle exposed to the host shell.
export default function TaskStatusChart() {
  const tasks = useAppSelector((state) => state.tasks.items);

  const data = STATUS_ORDER.map((status) => ({
    status,
    label: STATUS_LABELS[status],
    count: tasks.filter((t) => t.status === status).length,
  }));

  return (
    <div className="widget-card">
      <h3 className="widget-title">Tasks by Status</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "rgba(59,91,253,0.06)" }} contentStyle={{ fontSize: 13, borderRadius: 8 }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.status} fill={STATUS_COLORS[entry.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
