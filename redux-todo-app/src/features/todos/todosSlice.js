import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    
  ],
  filter: "all" 
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(description) {
        return {
          payload: {
            id: nanoid(),
            description,
            isDone: false,
          },
        };
      },
    },
    toggleTask(state, action) {
      const id = action.payload;
      const t = state.items.find((it) => it.id === id);
      if (t) t.isDone = !t.isDone;
    },
    editTask(state, action) {
      const { id, description } = action.payload;
      const t = state.items.find((it) => it.id === id);
      if (t) t.description = description;
    },
    removeTask(state, action) {
      const id = action.payload;
      state.items = state.items.filter((it) => it.id !== id);
    },
    setFilter(state, action) {
      state.filter = action.payload; 
    },
    
    setAll(state, action) {
      return action.payload;
    }
  },
});

export const { addTask, toggleTask, editTask, removeTask, setFilter, setAll } =
  todosSlice.actions;

export default todosSlice.reducer;
