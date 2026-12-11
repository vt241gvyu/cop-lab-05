// Колонки таблиці: поле в даних і підпис у заголовку.
export const COLUMNS = [
  { key: 'name', label: 'Країна' },
  { key: 'region', label: 'Регіон' },
  { key: 'gdp', label: 'ВВП, дол. США' },
  { key: 'population', label: 'Населення' },
  { key: 'unemployment', label: 'Безробіття, %' },
  { key: 'lifeExpectancy', label: 'Тривалість життя, р.' },
];

// Повертає НОВИЙ відсортований масив, вихідний не змінюється.
// Країни без значення (null) завжди внизу.
export function sortRows(rows, sortKey, direction) {
  const sign = direction === 'asc' ? 1 : -1;
  const copy = [...rows];

  copy.sort((a, b) => {
    const left = a[sortKey];
    const right = b[sortKey];
    if (left === null) return 1;
    if (right === null) return -1;
    if (typeof left === 'string') return left.localeCompare(right, 'uk') * sign;
    return (left - right) * sign;
  });

  return copy;
}

// Сума поля по країнах (країни без даних пропускаємо).
export function sumBy(rows, key) {
  return rows.reduce((sum, row) => sum + (row[key] ?? 0), 0);
}

// Середнє поля по країнах, де воно є.
export function averageBy(rows, key) {
  const withData = rows.filter((row) => row[key] !== null);
  if (withData.length === 0) {
    return 0;
  }
  return sumBy(withData, key) / withData.length;
}
