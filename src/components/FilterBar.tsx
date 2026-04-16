import React from "react";
import { useTaskState, useTaskDispatch } from "../context/TaskContext";
import type { FilterOptions } from "../types";

const FilterBar: React.FC = () => {
  const { filterOptions } = useTaskState();
  const dispatch = useTaskDispatch();

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    dispatch({ type: "SET_FILTER", payload: { [key]: value } });
  };

  return (
    <div className="space-y-5">
      <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
        筛选
      </h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-600 mb-1.5">
            状态
          </label>
          <select
            value={filterOptions.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="w-full px-3 py-2 bg-white/50 border border-zinc-200 rounded-xl text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          >
            <option value="all">全部</option>
            <option value="todo">待办</option>
            <option value="in-progress">进行中</option>
            <option value="done">已完成</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-600 mb-1.5">
            优先级
          </label>
          <select
            value={filterOptions.priority}
            onChange={(e) => handleFilterChange("priority", e.target.value)}
            className="w-full px-3 py-2 bg-white/50 border border-zinc-200 rounded-xl text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          >
            <option value="all">全部</option>
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-600 mb-1.5">
            排序方式
          </label>
          <select
            value={filterOptions.sortBy}
            onChange={(e) => handleFilterChange("sortBy", e.target.value)}
            className="w-full px-3 py-2 bg-white/50 border border-zinc-200 rounded-xl text-sm shadow-sm"
          >
            <option value="createdAt">创建时间</option>
            <option value="priority">优先级</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
