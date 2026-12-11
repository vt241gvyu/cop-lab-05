import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import ChartTypeSwitcher from './ChartTypeSwitcher.jsx';
import IndicatorChart from './IndicatorChart.jsx';
import SectionHeader from './SectionHeader.jsx';
import SelectField from './SelectField.jsx';
import { setChartType } from '../store/chartSlice.js';
import { selectChartType } from '../store/selectors.js';

// Connect-компонент: з'єднує store (тип графіка) з презентаційними
// ChartTypeSwitcher та IndicatorChart. Дані й список показників дає батько.
// Вибраний показник - локальний стан: він потрібен лише цьому віджету.
export default function ChartWidget({ title, subtitle, data, xKey, indicators }) {
  const chartType = useSelector(selectChartType);
  const dispatch = useDispatch();
  const [indicatorKey, setIndicatorKey] = useState(indicators[0].key);

  const series = indicators.find((indicator) => indicator.key === indicatorKey);
  const options = indicators.map((indicator) => ({ value: indicator.key, label: indicator.label }));
  // Буває, що World Bank не має жодного значення показника (напр. безробіття малих країн).
  const hasValues = data.some((row) => row[indicatorKey] !== null);

  return (
    <Card>
      <SectionHeader title={title} subtitle={subtitle}>
        <SelectField label="Показник" options={options} value={indicatorKey} onChange={setIndicatorKey} />
        <ChartTypeSwitcher value={chartType} onChange={(type) => dispatch(setChartType(type))} />
      </SectionHeader>
      <CardContent>
        {hasValues ? (
          <IndicatorChart data={data} xKey={xKey} series={series} type={chartType} />
        ) : (
          <p className="py-12 text-center text-muted-foreground">Немає даних для цього показника.</p>
        )}
      </CardContent>
    </Card>
  );
}
