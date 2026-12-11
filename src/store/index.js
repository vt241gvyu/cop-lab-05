import { configureStore } from '@reduxjs/toolkit';
import chartReducer from './chartSlice.js';
import favoritesReducer from './favoritesSlice.js';
import filtersReducer from './filtersSlice.js';
import themeReducer from './themeSlice.js';

// Єдиний store застосунку (single source of truth).
// Стан виглядає так: { filters: {...}, theme: 'light', favorites: [...], chart: { type } }.
// Кожну частину обслуговує свій reducer зі свого slice.
// Потік даних: компонент -> dispatch(action) -> reducer -> новий стан -> useSelector -> компонент.
export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    theme: themeReducer,
    favorites: favoritesReducer,
    chart: chartReducer,
  },
});
