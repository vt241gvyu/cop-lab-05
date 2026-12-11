import { createSlice } from '@reduxjs/toolkit';

// Обрані країни: масив { code, name }. Назву зберігаємо, щоб показати її в панелі
// «Обране» без додаткового запиту до API.
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [],
  reducers: {
    // Якщо країна вже в обраному - прибираємо, інакше додаємо.
    toggleFavorite(state, action) {
      const { code, name } = action.payload;
      const exists = state.some((item) => item.code === code);
      if (exists) {
        return state.filter((item) => item.code !== code);
      }
      return [...state, { code, name }];
    },
    removeFavorite(state, action) {
      return state.filter((item) => item.code !== action.payload);
    },
  },
});

export const { toggleFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
