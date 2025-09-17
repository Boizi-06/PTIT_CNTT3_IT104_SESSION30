import { useState } from "react";

export default function TaskInput({
  onAdd,
}: {
  onAdd: (title: string) => void;
}) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  };

  return (
    <div className="input-card">
      <input
        className="input-field"
        placeholder="Nhập tên công việc"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <button className="add-btn" onClick={handleAdd}>
        Thêm công việc
      </button>
    </div>
  );
}
