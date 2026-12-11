import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_FILTERS } from '../utils/filters.js';

// Фільтри головної сторінки: { search, region, incomeLevel, limit }.
// createSlice створює reducer і action creators (setFilter, resetFilters) одним викликом.
const filtersSlice = createSlice({
  name: 'filters',
  initialState: DEFAULT_FILTERS,
  reducers: {
    // dispatch(setFilter({ name: 'region', value: 'ECS' }))
    // Старий об'єкт не змінюємо: копіюємо його і замінюємо одне поле.
    setFilter(state, action) {
      const { name, value } = action.payload;
      return { ...state, [name]: value };
    },
    // dispatch(resetFilters()) - повертаємо початкові значення.
    resetFilters() {
      return DEFAULT_FILTERS;
    },
  },
});

export const { setFilter, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
