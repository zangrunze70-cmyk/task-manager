import React, { useMemo } from "react";
import type { Task, FilterOptions, TaskStatus } from "../types";

import SortableTaskCard from "./SortableTaskCard";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useTaskDispatch } from "../context/TaskContext";
import { statusLabels } from "../utils/taskHelpers";

interface BoardViewProps {
  tasks: Task[];
  filterOptions: FilterOptions;
  onEditTask: (task: Task) => void;
  isLoading?: boolean;
}

const columns: { id: TaskStatus; title: string }[] = [
  { id: "todo", title: statusLabels.todo },
  { id: "in-progress", title: statusLabels["in-progress"] },
  { id: "done", title: statusLabels.done },
];

const BoardView: React.FC<BoardViewProps> = ({
  tasks,
  filterOptions,
  onEditTask,
  isLoading,
}) => {
  const dispatch = useTaskDispatch();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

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

  const columnTasks = useMemo(() => {
    return columns.map((col) => ({
      ...col,
      tasks: filteredTasks.filter((t) => t.status === col.id),
    }));
  }, [filteredTasks]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;

    let targetStatus: TaskStatus | null = null;

    if (columns.some((col) => col.id === overId)) {
      targetStatus = overId as TaskStatus;
    } else {
      const task = filteredTasks.find((t) => t.id === overId);
      if (task) targetStatus = task.status;
    }

    if (targetStatus) {
      const task = filteredTasks.find((t) => t.id === taskId);
      if (task && task.status !== targetStatus) {
        dispatch({
          type: "UPDATE_TASK",
          payload: { id: taskId, status: targetStatus },
        });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-zinc-300 border-t-zinc-800" />
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {columnTasks.map((column) => (
          <div
            key={column.id}
            id={column.id}
            className="bg-zinc-50/80 backdrop-blur-sm rounded-2xl p-4 border border-zinc-200/50"
          >
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="font-semibold text-zinc-700">{column.title}</h2>
              <span className="text-xs text-zinc-400 bg-white/60 px-2 py-0.5 rounded-full">
                {column.tasks.length}
              </span>
            </div>

            <SortableContext
              items={column.tasks.map((t) => t.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3 min-h-[200px]">
                {column.tasks.map((task) => (
                  <SortableTaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEditTask}
                  />
                ))}

                {column.tasks.length === 0 && (
                  <div className="text-center py-8 text-zinc-400 text-sm border border-dashed border-zinc-300 rounded-xl bg-white/40">
                    暂无任务
                  </div>
                )}
              </div>
            </SortableContext>
          </div>
        ))}
      </div>
    </DndContext>
  );
};

export default BoardView;
