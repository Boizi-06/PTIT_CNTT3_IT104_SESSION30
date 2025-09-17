import { useTasks } from "../hooks/useTasks";
import TaskInput from "./TaskInput";
import TaskFilters from "./TaskFilters";
import TaskList from "./TaskList";
import LoadingOverlay from "./LoadingOverlay";
import { useState } from "react";

export default function TodoApp() {
  const {
    tasks,
    loading,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    clearCompleted,
    clearAll,
  } = useTasks();
  const [filter, setFilter] = useState<"all" | "done" | "active">("all");

  return (
    <div className="todo-container">
      <h1>Quản lý công việc</h1>

      <TaskInput onAdd={addTask} />

      <TaskFilters filter={filter} setFilter={setFilter} />

      <TaskList
        tasks={tasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />

      <div className="bulk-actions">
        <button className="danger" onClick={clearCompleted}>
          Xóa công việc hoàn thành
        </button>
        <button className="danger" onClick={clearAll}>
          Xóa tất cả công việc
        </button>
      </div>

      {loading && <LoadingOverlay />}
    </div>
  );
}
