import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Task, TaskStatus } from "@/types/task";

interface TasksState {
  items: Task[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  statusFilter: TaskStatus | "ALL";
}

const initialState: TasksState = {
  items: [],
  status: "idle",
  error: null,
  statusFilter: "ALL",
};

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await fetch("/api/tasks");
  if (!res.ok) {
    throw new Error(`Failed to load tasks: ${res.status}`);
  }
  const data: Task[] = await res.json();
  return data;
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setStatusFilter(state, action: PayloadAction<TaskStatus | "ALL">) {
      state.statusFilter = action.payload;
    },
    updateTaskStatus(state, action: PayloadAction<{ id: number; status: TaskStatus }>) {
      const task = state.items.find((t) => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const { setStatusFilter, updateTaskStatus } = tasksSlice.actions;
export default tasksSlice.reducer;
