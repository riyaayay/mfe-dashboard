"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setStatusFilter, updateTaskStatus } from "@/store/tasksSlice";
import type { TaskStatus } from "@/types/task";

const STATUS_OPTIONS: (TaskStatus | "ALL")[] = ["ALL", "TODO", "IN_PROGRESS", "DONE"];

const PRIORITY_BADGE: Record<string, string> = {
  HIGH: "badge badge-high",
  MEDIUM: "badge badge-medium",
  LOW: "badge badge-low",
};

export default function TaskTable() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.items);
  const filter = useAppSelector((state) => state.tasks.statusFilter);

  const visibleTasks = filter === "ALL" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="widget-card widget-card-wide">
      <div className="widget-header-row">
        <h3 className="widget-title">Task List</h3>
        <div className="filter-group" role="group" aria-label="Filter by status">
          {STATUS_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              className={`filter-chip ${filter === option ? "filter-chip-active" : ""}`}
              onClick={() => dispatch(setStatusFilter(option))}
            >
              {option === "ALL" ? "All" : option.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Priority</th>
            <th>Due</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {visibleTasks.map((task) => (
            <tr key={task.id}>
              <td>
                <span className="task-title">{task.title}</span>
                <span className="task-desc">{task.description}</span>
              </td>
              <td>
                <span className={PRIORITY_BADGE[task.priority]}>{task.priority}</span>
              </td>
              <td>{new Date(task.dueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</td>
              <td>
                <select
                  className="status-select"
                  value={task.status}
                  onChange={(e) =>
                    dispatch(updateTaskStatus({ id: task.id, status: e.target.value as TaskStatus }))
                  }
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {visibleTasks.length === 0 && <p className="widget-empty">No tasks match this filter.</p>}
    </div>
  );
}
