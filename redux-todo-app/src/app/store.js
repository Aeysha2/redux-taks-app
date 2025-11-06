import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todos/todosSlice";

// utils pour localStorage
const LOCAL_KEY = "redux_todos_v1";

const loadState = () => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Could not load state", e);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const toSave = JSON.stringify(state);
    localStorage.setItem(LOCAL_KEY, toSave);
  } catch (e) {
    console.warn("Could not save state", e);
  }
};

const preloadedState = loadState();

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  preloadedState,
});

// sauvegarde à chaque changement (throttle simple)
store.subscribe(() => {
  saveState({
    todos: store.getState().todos,
  });
});

export default store;
