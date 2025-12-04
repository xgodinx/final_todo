import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push(action.payload);
    },
    updateTask: (state, action) => {
      const index = state.list.findIndex(
        (task) => task.id === action.payload.id
      );
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteTask: (state, action) => {
      state.list = state.list.filter((task) => task.id !== action.payload);
    },
    toggleComplete: (state, action) => {
      const task = state.list.find((task) => task.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    sortTasks: (state, action) => {
      state.list.sort((a, b) => {
        if (a.title < b.title) return action.payload === "asc" ? -1 : 1;
        if (a.title > b.title) return action.payload === "asc" ? 1 : -1;
        return 0;
      });
    },
  },
});

export const { addTask, updateTask, deleteTask, toggleComplete, sortTasks } =
  tasksSlice.actions;
export default tasksSlice.reducer;
