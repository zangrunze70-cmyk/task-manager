// src/components/TaskForm.tsx
import React, { useState, useEffect } from "react";
import type { Task, TaskStatus, TaskPriority } from "../types";
import { useTaskDispatch } from "../context/TaskContext";
import { statusLabels, priorityConfig } from "../utils/taskHelpers";

interface TaskFormProps {
  task?: Task | null;
  onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onClose }) => {
  const dispatch = useTaskDispatch();
  const isEditMode = !!task;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [titleError, setTitleError] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
      setPriority(task.priority);
    } else {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
    }
    setTitleError("");
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError("标题不能为空");
      return;
    }
    if (isEditMode && task) {
      dispatch({
        type: "UPDATE_TASK",
        payload: {
          id: task.id,
          title: title.trim(),
          description: description.trim(),
          status,
          priority,
        },
      });
    } else {
      dispatch({
        type: "ADD_TASK",
        payload: {
          title: title.trim(),
          description: description.trim(),
          status,
          priority,
        },
      });
    }
    onClose();
  };

  return (
    // 🔥 改动点 1：外层遮罩
    // 原来：bg-black bg-opacity-50
    // 现在：bg-zinc-900/20 backdrop-blur-sm（毛玻璃模糊背景）
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/20 backdrop-blur-sm">
      {/* 🔥 改动点 2：内层弹窗容器 */}
      {/* 原来：bg-white rounded-lg shadow-xl w-full max-w-md */}
      {/* 现在：glass rounded-2xl shadow-2xl w-full max-w-lg（玻璃质感 + 更大圆角 + 更宽一点） */}
      <div className="glass rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* 头部：调整边框颜色和文字颜色，更柔和 */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-zinc-200/50">
          <h2 className="text-xl font-semibold text-zinc-800">
            {isEditMode ? "编辑任务" : "新建任务"}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100/50 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* 表单内容 */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* 标题字段 */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-zinc-600 mb-1.5"
            >
              标题 <span className="text-rose-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) setTitleError("");
              }}
              className={`w-full px-4 py-2.5 bg-white/60 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 transition-all ${
                titleError
                  ? "border-rose-300 focus:border-rose-400"
                  : "border-zinc-200 focus:border-zinc-300"
              }`}
              placeholder="输入任务标题"
            />
            {titleError && (
              <p className="mt-1.5 text-sm text-rose-500 flex items-center gap-1">
                <span>⚠️</span> {titleError}
              </p>
            )}
          </div>

          {/* 描述字段 */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-zinc-600 mb-1.5"
            >
              描述
            </label>
            <textarea
              id="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/60 border border-zinc-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 resize-none"
              placeholder="输入任务描述（可选）"
            />
          </div>

          {/* 状态字段 */}
          <div>
            <label
              htmlFor="status"
              className="block text-sm font-medium text-zinc-600 mb-1.5"
            >
              状态
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
              className="w-full px-4 py-2.5 bg-white/60 border border-zinc-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            >
              {Object.entries(statusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* 优先级字段 */}
          <div>
            <label
              htmlFor="priority"
              className="block text-sm font-medium text-zinc-600 mb-1.5"
            >
              优先级
            </label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full px-4 py-2.5 bg-white/60 border border-zinc-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            >
              {Object.entries(priorityConfig).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* 按钮组 */}
          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-zinc-600 bg-white/60 border border-zinc-200 rounded-xl hover:bg-white hover:border-zinc-300 transition-all"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-xl hover:bg-zinc-800 shadow-sm transition-all"
            >
              {isEditMode ? "保存更改" : "创建任务"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
