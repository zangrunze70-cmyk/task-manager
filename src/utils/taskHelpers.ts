import type { TaskPriority, TaskStatus } from "../types";

export const statusConfig: Record<TaskStatus, { color: string }> = {
  todo: { color: "bg-zinc-100 text-zinc-700" },
  "in-progress": { color: "bg-amber-100 text-amber-700" },
  done: { color: "bg-emerald-100 text-emerald-700" },
};

export const priorityConfig: Record<
  TaskPriority,
  { label: string; color: string }
> = {
  low: { label: "低", color: "bg-blue-100 text-blue-700" },
  medium: { label: "中", color: "bg-amber-100 text-amber-700" },
  high: { label: "高", color: "bg-rose-100 text-rose-700" },
};

export const priorityWeight: Record<TaskPriority, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

export const statusLabels: Record<TaskStatus, string> = {
  todo: "待办",
  "in-progress": "进行中",
  done: "已完成",
};
