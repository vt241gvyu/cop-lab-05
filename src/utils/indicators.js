import { compactNumber, decimalNumber } from './formatters.js';

// Колонки таблиці показників на сторінці країни і показники її графіка.
// key - поле в рядку року, format - як показувати число.
export const INDICATORS = [
  { key: 'gdp', label: 'ВВП, дол. США', format: compactNumber },
  { key: 'gdpPerCapita', label: 'ВВП на особу, дол. США', format: compactNumber },
  { key: 'population', label: 'Населення', format: compactNumber },
  { key: 'inflation', label: 'Інфляція, %', format: decimalNumber },
  { key: 'unemployment', label: 'Безробіття, %', format: decimalNumber },
  { key: 'lifeExpectancy', label: 'Тривалість життя, р.', format: decimalNumber },
];

// Показники графіка на дашборді - ті числові колонки, що є в таблиці країн.
export const COUNTRY_CHART_INDICATORS = INDICATORS.filter((indicator) =>
  ['gdp', 'population', 'unemployment', 'lifeExpectancy'].includes(indicator.key),
);

// Скільки країн максимум показуємо на графіку, щоб підписи читалися.
export const CHART_COUNTRY_LIMIT = 20;
