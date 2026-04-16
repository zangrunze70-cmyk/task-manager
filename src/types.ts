export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: number;
}

export type CreateTaskDTO = Omit<Task, "id" | "createdAt">;
export type UpdateTaskDTO = Partial<Omit<Task, "id">> & { id: string };

export interface FilterOptions {
  status?: TaskStatus | "all";
  priority?: TaskPriority | "all";
  sortBy?: "createdAt" | "priority";
  sortOrder?: "asc" | "desc";
}
