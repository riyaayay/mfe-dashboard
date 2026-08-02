"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchTasks } from "@/store/tasksSlice";
import StatCard from "./widgets/StatCard";

// Each widget is dynamically imported so it behaves like an independently
// deployable Micro Frontend "remote" — the host shell only knows about the
// widget's public component boundary, not its internals, and each one can
// be built/deployed on its own timeline in a real MFE setup (e.g. via
// Webpack Module Federation or Next.js dynamic remotes).
const TaskStatusChart = dynamic(() => import("./widgets/TaskStatusChart"), {
  ssr: false,
  loading: () => <WidgetSkeleton />,
});
const PriorityBreakdownChart = dynamic(() => import("./widgets/PriorityBreakdownChart"), {
  ssr: false,
  loading: () => <WidgetSkeleton />,
});
const TaskTable = dynamic(() => import("./widgets/TaskTable"), {
  ssr: false,
  loading: () => <WidgetSkeleton wide />,
});

function WidgetSkeleton({ wide = false }: { wide?: boolean }) {
  return <div className={`widget-card widget-skeleton ${wide ? "widget-card-wide" : ""}`} />;
}

export default function DashboardShell() {
  const dispatch = useAppDispatch();
  const { items: tasks, status, error } = useAppSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "DONE").length;
  const inProgress = tasks.filter((t) => t.status === "IN_PROGRESS").length;
  const highPriority = tasks.filter((t) => t.priority === "HIGH" && t.status !== "DONE").length;

  if (status === "loading" || status === "idle") {
    return (
      <div className="dashboard-grid">
        <p className="loading-text">Loading dashboard…</p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="dashboard-grid">
        <p className="error-text">Couldn&apos;t load tasks: {error}</p>
      </div>
    );
  }

  return (
    <>
      <div className="stat-row">
        <StatCard label="Total Tasks" value={total} />
        <StatCard label="In Progress" value={inProgress} accent="amber" />
        <StatCard label="Completed" value={done} accent="green" />
        <StatCard label="High Priority Open" value={highPriority} accent="red" />
      </div>

      <div className="dashboard-grid">
        <TaskStatusChart />
        <PriorityBreakdownChart />
        <TaskTable />
      </div>
    </>
  );
}
