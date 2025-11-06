import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask, removeTask } from "../features/todos/todosSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.description);

  const save = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    dispatch(editTask({ id: task.id, description: trimmed }));
    setEditing(false);
  };

  return (
    <div
      style={{
        padding: 12,
        borderRadius: 8,
        border: "1px solid #e0e0e0",
        marginBottom: 8,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: task.isDone ? "#f0fff4" : "white"
      }}
    >
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      <div style={{ flex: 1 }}>
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") save(); }}
            style={{ width: "100%", padding: 6 }}
          />
        ) : (
          <div style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
            {task.description}
          </div>
        )}
      </div>

      {editing ? (
        <>
          <button onClick={save} style={{ padding: "6px 10px" }}>Save</button>
          <button onClick={() => { setEditing(false); setValue(task.description); }}>Cancel</button>
        </>
      ) : (
        <>
          <button onClick={() => setEditing(true)} style={{ padding: "6px 10px" }}>Edit</button>
          <button onClick={() => dispatch(removeTask(task.id))} style={{ padding: "6px 10px" }}>Delete</button>
        </>
      )}
    </div>
  );
};

export default Task;
