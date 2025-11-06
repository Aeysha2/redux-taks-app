import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/todos/todosSlice";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(addTask(trimmed));
    setText("");
  };

  const onKey = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div style={{ marginBottom: 16, display: "flex", gap: 8 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKey}
        placeholder="Nouvelle tâche..."
        style={{ flex: 1, padding: "8px 10px", borderRadius: 6, border: "1px solid #ccc" }}
      />
      <button onClick={handleAdd} style={{ padding: "8px 12px", borderRadius: 6 }}>
        Ajouter
      </button>
    </div>
  );
};

export default AddTask;
