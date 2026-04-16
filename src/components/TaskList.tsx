// src/components/TaskList.tsx
import React, { useMemo } from "react";
import type { Task, FilterOptions } from "../types";
import TaskCard from "./TaskCard";
import { priorityWeight } from "../utils/taskHelpers";

interface TaskListProps {
  tasks: Task[];
  filterOptions: FilterOptions;
  onEditTask: (task: Task) => void;
  isLoading?: boolean;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filterOptions,
  onEditTask,
  isLoading,
}) => {
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (
        filterOptions.status !== "all" &&
        task.status !== filterOptions.status
      )
        return false;
      if (
        filterOptions.priority !== "all" &&
        task.priority !== filterOptions.priority
      )
        return false;
      return true;
    });
  }, [tasks, filterOptions]);

  const sortedTasks = useMemo(() => {
    const sorted = [...filteredTasks];
    const { sortBy, sortOrder } = filterOptions;
    sorted.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "createdAt") {
        comparison = a.createdAt - b.createdAt;
      } else if (sortBy === "priority") {
        comparison = priorityWeight[a.priority] - priorityWeight[b.priority];
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });
    return sorted;
  }, [filteredTasks, filterOptions]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-zinc-300 border-t-zinc-800"></div>
        <span className="ml-3 text-zinc-500">加载任务中...</span>
      </div>
    );
  }

  if (sortedTasks.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center border border-dashed border-zinc-300">
        <div className="text-5xl mb-4">📋</div>
        <p className="text-zinc-500 text-lg font-medium">暂无任务</p>
        <p className="text-zinc-400 text-sm mt-1">点击上方按钮创建新任务</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedTasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEditTask} />
      ))}
    </div>
  );
};

export default TaskList;
