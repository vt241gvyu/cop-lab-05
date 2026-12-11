// Початкові значення форми фільтрів. Їх же використовує кнопка «Скинути фільтри».
export const DEFAULT_FILTERS = {
  search: '',
  region: 'all',
  incomeLevel: 'all',
  limit: 'all',
};

// Коди регіонів World Bank (параметр region у запиті /country).
export const REGION_OPTIONS = [
  { value: 'all', label: 'Усі регіони' },
  { value: 'EAS', label: 'Східна Азія і Тихоокеанський регіон' },
  { value: 'ECS', label: 'Європа і Центральна Азія' },
  { value: 'LCN', label: 'Латинська Америка і Карибський басейн' },
  { value: 'MEA', label: 'Близький Схід і Північна Африка' },
  { value: 'NAC', label: 'Північна Америка' },
  { value: 'SAS', label: 'Південна Азія' },
  { value: 'SSF', label: 'Африка на південь від Сахари' },
];

// Коди рівнів доходу World Bank (параметр incomeLevel у запиті /country).
export const INCOME_OPTIONS = [
  { value: 'all', label: 'Усі рівні доходу' },
  { value: 'HIC', label: 'Високий' },
  { value: 'UMC', label: 'Вищий за середній' },
  { value: 'LMC', label: 'Нижчий за середній' },
  { value: 'LIC', label: 'Низький' },
];

export const LIMIT_OPTIONS = [
  { value: '10', label: '10 країн' },
  { value: '25', label: '25 країн' },
  { value: '50', label: '50 країн' },
  { value: 'all', label: 'Усі країни' },
];

// Країни, у назві яких є рядок пошуку (без урахування регістру). Повертає новий масив.
export function filterByName(rows, search) {
  const text = search.trim().toLowerCase();
  if (text === '') {
    return rows;
  }
  return rows.filter((row) => row.name.toLowerCase().includes(text));
}

// Перші limit рядків; 'all' - усі. slice не змінює вихідний масив.
export function limitRows(rows, limit) {
  return limit === 'all' ? rows : rows.slice(0, Number(limit));
}
