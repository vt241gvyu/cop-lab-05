import { useState } from 'react';
import ChartWidget from './ChartWidget.jsx';
import CountriesTable from './CountriesTable.jsx';
import RegionKpis from './RegionKpis.jsx';
import { sortRows } from '../utils/countries.js';
import { limitRows } from '../utils/filters.js';
import { CHART_COUNTRY_LIMIT, COUNTRY_CHART_INDICATORS } from '../utils/indicators.js';

// Дані й ліміт приходять пропсами від CountriesContainer.
// Сортування - локальний useState: воно потрібне лише цій таблиці й не є глобальним станом
// (у ТЗ глобальні - фільтри, обране, тема), тому в store його не переносимо.
export default function CountriesDashboard({ countries, limit }) {
  const [sortKey, setSortKey] = useState('gdp');
  const [direction, setDirection] = useState('desc');

  // Похідні дані: рахуються під час рендеру, у стані не зберігаються.
  // Спочатку сортуємо, потім беремо перші limit країн (напр. топ-10 за ВВП).
  const visibleCountries = limitRows(sortRows(countries, sortKey, direction), limit);
  // Графік показує ті самі країни, що й таблиця (у тому ж порядку), але не більше 20.
  const chartCountries = visibleCountries.slice(0, CHART_COUNTRY_LIMIT);

  function handleSort(key) {
    if (key === sortKey) {
      setDirection(direction === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setDirection('asc');
    }
  }

  return (
    <>
      <RegionKpis countries={visibleCountries} />
      <ChartWidget
        title="Порівняння країн"
        subtitle={`Країни з поточної вибірки (${chartCountries.length} з ${visibleCountries.length}), порядок як у таблиці`}
        data={chartCountries}
        xKey="name"
        indicators={COUNTRY_CHART_INDICATORS}
      />
      <CountriesTable rows={visibleCountries} sortKey={sortKey} direction={direction} onSort={handleSort} />
    </>
  );
}
