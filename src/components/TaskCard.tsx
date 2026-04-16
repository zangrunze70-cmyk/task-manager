// src/components/TaskCard.tsx
import type { ChangeEvent } from "react";
import type { Task, TaskStatus, TaskPriority } from "../types";
import { useTaskDispatch } from "../context/TaskContext";
import {
  priorityConfig,
  statusConfig,
  statusLabels,
} from "../utils/taskHelpers";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  isDraggable?: boolean; // 用于看板拖拽时增加样式
}

const TaskCard = ({
  task,
  onEdit,
  isDraggable = false,
}: TaskCardProps) => {
  const dispatch = useTaskDispatch();

  const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value as TaskStatus;
    dispatch({
      type: "UPDATE_TASK",
      payload: { id: task.id, status: newStatus },
    });
  };

  const handlePriorityChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newPriority = e.target.value as TaskPriority;
    dispatch({
      type: "UPDATE_TASK",
      payload: { id: task.id, priority: newPriority },
    });
  };

  const handleDelete = () => {
    if (window.confirm("确定删除此任务吗？")) {
      dispatch({ type: "DELETE_TASK", payload: task.id });
    }
  };

  return (
    <div
      className={`bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-zinc-200/60 shadow-card hover:shadow-card-hover transition-all duration-200 ${
        isDraggable ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-base font-semibold text-zinc-800 leading-tight pr-2">
          {task.title}
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
            title="编辑"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M17 3L21 7L7 21H3V17L17 3Z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="删除"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7H20M10 11V17M14 11V17M5 7L6 19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19L19 7M9 7V4C9 3.44772 9.44772 3 10 3H14C14.5523 3 15 3.44772 15 4V7" />
            </svg>
          </button>
        </div>
      </div>
      <p className="text-sm text-zinc-500 mb-4 line-clamp-2 leading-relaxed">
        {task.description || "暂无描述"}
      </p>
      <div className="flex flex-wrap gap-2 items-center text-xs">
        <select
          value={task.status}
          onChange={handleStatusChange}
          className={`rounded-full px-3 py-1 text-xs font-medium border-none outline-none cursor-pointer ${statusConfig[task.status].color} bg-opacity-80`}
        >
          {Object.entries(statusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={task.priority}
          onChange={handlePriorityChange}
          className={`rounded-full px-3 py-1 text-xs font-medium border-none outline-none cursor-pointer ${priorityConfig[task.priority].color} bg-opacity-80`}
        >
          {Object.entries(priorityConfig).map(([value, { label }]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className="text-zinc-400 ml-auto">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
