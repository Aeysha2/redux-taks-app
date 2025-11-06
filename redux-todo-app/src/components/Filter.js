import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../features/todos/todosSlice";

const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  return (
    <div className="filter-buttons">
      <button
        className={filter === "all" ? "active all" : "all"}
        onClick={() => dispatch(setFilter("all"))}
      >
        All
      </button>
      <button
        className={filter === "done" ? "active done" : "done"}
        onClick={() => dispatch(setFilter("done"))}
      >
        Done
      </button>
      <button
        className={filter === "not" ? "active not" : "not"}
        onClick={() => dispatch(setFilter("not"))}
      >
        Not Done
      </button>
    </div>
  );
};

export default Filter;
