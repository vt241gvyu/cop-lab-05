import { configureStore } from '@reduxjs/toolkit';
import chartReducer from './chartSlice.js';
import favoritesReducer from './favoritesSlice.js';
import filtersReducer from './filtersSlice.js';
import themeReducer from './themeSlice.js';

// Єдиний store застосунку. Кожен ключ - окремий slice зі своїм reducer.
export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    theme: themeReducer,
    favorites: favoritesReducer,
    chart: chartReducer,
  },
});
