"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useAppSelector } from "@/store/hooks";
import type { TaskPriority } from "@/types/task";

const PRIORITY_ORDER: TaskPriority[] = ["HIGH", "MEDIUM", "LOW"];
const PRIORITY_COLORS: Record<TaskPriority, string> = {
  HIGH: "#DC2626",
  MEDIUM: "#D97706",
  LOW: "#64748B",
};

export default function PriorityBreakdownChart() {
  const tasks = useAppSelector((state) => state.tasks.items);

  const data = PRIORITY_ORDER.map((priority) => ({
    name: priority.charAt(0) + priority.slice(1).toLowerCase(),
    priority,
    value: tasks.filter((t) => t.priority === priority).length,
  })).filter((d) => d.value > 0);

  return (
    <div className="widget-card">
      <h3 className="widget-title">Priority Breakdown</h3>
      {data.length === 0 ? (
        <p className="widget-empty">No tasks yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2}>
              {data.map((entry) => (
                <Cell key={entry.priority} fill={PRIORITY_COLORS[entry.priority]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ fontSize: 13, borderRadius: 8 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
