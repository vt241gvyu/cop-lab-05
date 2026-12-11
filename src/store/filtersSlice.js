import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_FILTERS } from '../utils/filters.js';

// Фільтри головної сторінки: пошук, регіон, рівень доходу, кількість країн.
const filtersSlice = createSlice({
  name: 'filters',
  initialState: DEFAULT_FILTERS,
  reducers: {
    // dispatch(setFilter({ name: 'region', value: 'ECS' }))
    // Immer дозволяє писати "присвоєння", але насправді створює новий об'єкт стану.
    setFilter(state, action) {
      state[action.payload.name] = action.payload.value;
    },
    // Повертаємо початкові значення - це теж новий стан, старий не змінюється.
    resetFilters() {
      return DEFAULT_FILTERS;
    },
  },
});

export const { setFilter, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
