import { createSlice } from '@reduxjs/toolkit';

// Тема застосунку: 'light' або 'dark'. Стан - просто рядок.
const themeSlice = createSlice({
  name: 'theme',
  initialState: 'light',
  reducers: {
    // dispatch(toggleTheme()) - reducer повертає нове значення замість старого.
    toggleTheme(state) {
      return state === 'light' ? 'dark' : 'light';
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
