// src/context/TaskContext.tsx
import React, { createContext, useContext, useReducer, useEffect } from "react";
import type {
  Task,
  CreateTaskDTO,
  UpdateTaskDTO,
  FilterOptions,
} from "../types";

// 定义State的形状
interface TaskState {
  tasks: Task[];
  filterOptions: FilterOptions;
  isLoading: boolean; // 用于展示loading状态
}

// 定义所有可能的Action类型
type TaskAction =
  | { type: "ADD_TASK"; payload: CreateTaskDTO }
  | { type: "UPDATE_TASK"; payload: UpdateTaskDTO }
  | { type: "DELETE_TASK"; payload: string } // 传递id
  | { type: "SET_FILTER"; payload: Partial<FilterOptions> }
  | { type: "LOAD_TASKS"; payload: Task[] }
  | { type: "SET_LOADING"; payload: boolean };

// 初始状态
const initialState: TaskState = {
  tasks: [],
  filterOptions: {
    status: "all",
    priority: "all",
    sortBy: "createdAt",
    sortOrder: "desc",
  },
  isLoading: false,
};

// Reducer函数，根据Action更新State
// 为什么用useReducer？当状态逻辑复杂、有多种更新方式时，reducer可以让更新逻辑集中且可预测
function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask: Task = {
        ...action.payload,
        id: crypto.randomUUID(), // 生成唯一id
        createdAt: Date.now(),
      };
      // 添加后保存到localStorage的逻辑稍后处理
      return { ...state, tasks: [...state.tasks, newTask] };
    }
    case "UPDATE_TASK": {
      const { id, ...updates } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task,
        ),
      };
    }
    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }
    case "SET_FILTER": {
      return {
        ...state,
        filterOptions: { ...state.filterOptions, ...action.payload },
      };
    }
    case "LOAD_TASKS": {
      return { ...state, tasks: action.payload };
    }
    case "SET_LOADING": {
      return { ...state, isLoading: action.payload };
    }
    default:
      return state;
  }
}

// 创建Context，分别提供state和dispatch，避免不必要的重渲染
const TaskStateContext = createContext<TaskState | undefined>(undefined);
const TaskDispatchContext = createContext<
  React.Dispatch<TaskAction> | undefined
>(undefined);

// Provider组件
export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // 初始化时从localStorage加载数据，模拟异步加载，展示loading状态
  useEffect(() => {
    const loadTasks = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const stored = localStorage.getItem("tasks");
        if (stored) {
          const tasks = JSON.parse(stored) as Task[];
          dispatch({ type: "LOAD_TASKS", payload: tasks });
        } else {
          // 如果没有数据，可以插入一些假数据用于展示
          const demoData: Task[] = [
            {
              id: "1",
              title: "学习React",
              description: "掌握Hooks和组件化思想",
              status: "todo",
              priority: "high",
              createdAt: Date.now() - 86400000,
            },
            {
              id: "2",
              title: "搭建项目骨架",
              description: "配置Tailwind和TypeScript",
              status: "in-progress",
              priority: "medium",
              createdAt: Date.now() - 43200000,
            },
          ];
          dispatch({ type: "LOAD_TASKS", payload: demoData });
          localStorage.setItem("tasks", JSON.stringify(demoData));
        }
      } catch (error) {
        console.error("Failed to load tasks:", error);
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };
    loadTasks();
  }, []);

  // 每当tasks变化时，同步到localStorage
  useEffect(() => {
    // 避免在初始化加载时覆盖空数组
    if (!state.isLoading) {
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    }
  }, [state.tasks, state.isLoading]);

  return (
    <TaskStateContext.Provider value={state}>
      <TaskDispatchContext.Provider value={dispatch}>
        {children}
      </TaskDispatchContext.Provider>
    </TaskStateContext.Provider>
  );
};

// 自定义Hooks，方便使用
export const useTaskState = () => {
  const context = useContext(TaskStateContext);
  if (context === undefined) {
    throw new Error("useTaskState must be used within a TaskProvider");
  }
  return context;
};

export const useTaskDispatch = () => {
  const context = useContext(TaskDispatchContext);
  if (context === undefined) {
    throw new Error("useTaskDispatch must be used within a TaskProvider");
  }
  return context;
};
