// src/store/index.js

import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice'; // ✅ Make sure path is correct

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
