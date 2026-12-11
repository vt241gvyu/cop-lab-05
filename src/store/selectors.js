// Селектори: єдине місце, яке знає, де саме в store лежать дані.
// Компоненти викликають useSelector(selectTheme) і не залежать від структури store.
export const selectFilters = (state) => state.filters;
export const selectTheme = (state) => state.theme;
export const selectFavorites = (state) => state.favorites;
export const selectChartType = (state) => state.chart.type;

// Селектор з параметром: useSelector((state) => selectIsFavorite(state, code)).
export const selectIsFavorite = (state, code) => state.favorites.some((item) => item.code === code);
