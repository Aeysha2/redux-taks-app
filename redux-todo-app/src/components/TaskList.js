import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const TaskList = () => {
  const items = useSelector((state) => state.todos.items);
  const filter = useSelector((state) => state.todos.filter);

  const visible = items.filter((t) => {
    if (filter === "all") return true;
    if (filter === "done") return t.isDone;
    if (filter === "not") return !t.isDone;
    return true;
  });

  return (
    <div>
      {visible.length === 0 ? (
        <p style={{ color: "#666" }}>Aucune tâche correspondante.</p>
      ) : (
        visible.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default TaskList;
