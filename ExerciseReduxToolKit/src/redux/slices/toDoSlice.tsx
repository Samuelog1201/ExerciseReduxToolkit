import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Task = {
  id: number;
  title: string;
  description: string;
};

type InitialState = {
  tasks: Task[];
};

// Estado inicial
const initialState: InitialState = {
  tasks: [],
};

export const toDoSlice = createSlice({
  name: "toDo",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },
    updateTask: (
      state,
      action: PayloadAction<{ id: number; title: string; description: string }>
    ) => {
      const index = state.tasks.findIndex((t) => t.id === action.payload.id);
      if (index >= 0) {
        state.tasks[index].title = action.payload.title;
        state.tasks[index].description = action.payload.description;
      }
    },
    removeTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
  },
});

// Exporto las actions y el reducer
export const { addTask, updateTask, removeTask } = toDoSlice.actions;
export default toDoSlice.reducer;
