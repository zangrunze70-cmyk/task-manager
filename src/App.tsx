// src/App.tsx
import { useState } from "react";
import { useTaskState } from "./context/TaskContext";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import BoardView from "./components/BoardView";
import TaskForm from "./components/TaskForm";
import type { Task } from "./types";

type ViewMode = "list" | "board";

function App() {
  const { tasks, filterOptions, isLoading } = useTaskState();
  const [viewMode, setViewMode] = useState<ViewMode>("board"); // 默认展示看板，更显质感
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleCreateNew = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* 毛玻璃导航栏 */}
      <header className="sticky top-0 z-20 glass border-b border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-semibold text-zinc-800 tracking-tight">
              Taskflow
            </h1>
            {/* 视图切换 */}
            <div className="flex items-center gap-1 bg-zinc-100/50 p-1 rounded-xl">
              <button
                onClick={() => setViewMode("list")}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                列表
              </button>
              <button
                onClick={() => setViewMode("board")}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all ${
                  viewMode === "board"
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                看板
              </button>
            </div>
          </div>
          <button
            onClick={handleCreateNew}
            className="bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm"
          >
            新建任务
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 左侧筛选区 - 毛玻璃卡片 */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="glass rounded-2xl p-4">
              <FilterBar />
            </div>
          </aside>

          {/* 右侧主内容区 */}
          <section className="flex-1 min-w-0">
            {viewMode === "list" ? (
              <TaskList
                tasks={tasks}
                filterOptions={filterOptions}
                onEditTask={handleEditTask}
                isLoading={isLoading}
              />
            ) : (
              <BoardView
                tasks={tasks}
                filterOptions={filterOptions}
                onEditTask={handleEditTask}
                isLoading={isLoading}
              />
            )}
          </section>
        </div>
      </main>

      {isFormOpen && <TaskForm task={editingTask} onClose={handleCloseForm} />}
    </div>
  );
}

export default App;
