import { useState } from "react";
import type { Task } from "../types";

export default function TaskList({
  tasks,
  filter,
  onToggle,
  onDelete,
  onEdit,
}: {
  tasks: Task[];
  filter: "all" | "done" | "active";
  onToggle: (t: Task) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, title: string) => void;
}) {
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.completed : !t.completed
  );

  const startEdit = (t: Task) => {
    setEditId(t.id);
    setEditText(t.title);
  };

  const saveEdit = (id: number) => {
    if (!editText.trim()) return;
    onEdit(id, editText.trim());
    setEditId(null);
  };

  return (
    <div className="list-card">
      {filtered.map((t) => (
        <div className="task-item" key={t.id}>
          <div className="task-left">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => onToggle(t)}
            />
            {editId === t.id ? (
              <input
                className="edit-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onBlur={() => saveEdit(t.id)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit(t.id)}
                autoFocus
              />
            ) : (
              <span className={t.completed ? "completed" : ""}>{t.title}</span>
            )}
          </div>

          <div className="task-actions">
            <button
              className="icon edit"
              onClick={() => startEdit(t)}
              title="Sửa"
            >
              ✏️
            </button>
            <button
              className="icon del"
              onClick={() => onDelete(t.id)}
              title="Xóa"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
