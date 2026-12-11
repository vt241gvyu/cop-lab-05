import { createSlice } from '@reduxjs/toolkit';

// Типи графіка, між якими можна перемикатися (кнопки в ChartTypeSwitcher).
export const CHART_TYPES = [
  { value: 'bar', label: 'Стовпчики' },
  { value: 'line', label: 'Лінія' },
  { value: 'area', label: 'Область' },
];

// Вибраний тип графіка. Один на весь застосунок: дашборд і сторінка країни
// показують графік того самого типу.
const chartSlice = createSlice({
  name: 'chart',
  initialState: { type: 'bar' },
  reducers: {
    // dispatch(setChartType('line')) - новий об'єкт стану з іншим type.
    setChartType(state, action) {
      return { ...state, type: action.payload };
    },
  },
});

export const { setChartType } = chartSlice.actions;
export default chartSlice.reducer;
