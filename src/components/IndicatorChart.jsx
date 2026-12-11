import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

// Кольори беруться з CSS-змінних теми, тому графік правильно виглядає і в темній темі.
const AXIS_TICK = { fill: 'var(--muted-foreground)', fontSize: 12 };
const TOOLTIP_STYLE = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8 };
const COLOR = 'var(--primary)';

// Презентаційний компонент графіка. Нічого не знає про store:
// усе приходить через props.
//   data   - масив рядків, напр. [{ name: 'Poland', gdp: 9e11 }, ...]
//   xKey   - поле для осі X ('name' на дашборді, 'year' на сторінці країни)
//   series - показник, який малюємо: { key: 'gdp', label: 'ВВП, дол. США', format }
//   type   - тип графіка: 'bar' | 'line' | 'area'
export default function IndicatorChart({ data, xKey, series, type }) {
  // Якщо точок багато (назви країн), підписи осі X повертаємо під кутом, щоб не налізали.
  const tiltLabels = data.length > 8;

  // Спільні частини для всіх трьох типів: сітка, осі й підказка.
  const commonParts = [
    <CartesianGrid key="grid" stroke="var(--border)" strokeDasharray="3 3" />,
    <XAxis
      key="x"
      dataKey={xKey}
      tick={AXIS_TICK}
      interval={0}
      angle={tiltLabels ? -40 : 0}
      textAnchor={tiltLabels ? 'end' : 'middle'}
    />,
    <YAxis key="y" tick={AXIS_TICK} width={72} tickFormatter={(value) => series.format.format(value)} />,
    <Tooltip
      key="tooltip"
      contentStyle={TOOLTIP_STYLE}
      cursor={{ fill: 'var(--muted)', stroke: 'var(--border)' }}
      formatter={(value) => [series.format.format(value), series.label]}
    />,
  ];
  const margin = { top: 8, right: 16, bottom: tiltLabels ? 48 : 8, left: 8 };

  // Вибір типу графіка: той самий набір даних, різна "фігура".
  let chart;
  if (type === 'line') {
    chart = (
      <LineChart data={data} margin={margin}>
        {commonParts}
        <Line dataKey={series.key} name={series.label} stroke={COLOR} strokeWidth={2} connectNulls />
      </LineChart>
    );
  } else if (type === 'area') {
    chart = (
      <AreaChart data={data} margin={margin}>
        {commonParts}
        <Area dataKey={series.key} name={series.label} stroke={COLOR} fill={COLOR} fillOpacity={0.2} connectNulls />
      </AreaChart>
    );
  } else {
    chart = (
      <BarChart data={data} margin={margin}>
        {commonParts}
        <Bar dataKey={series.key} name={series.label} fill={COLOR} />
      </BarChart>
    );
  }

  // ResponsiveContainer розтягує графік на всю ширину картки.
  return (
    <ResponsiveContainer width="100%" height={320}>
      {chart}
    </ResponsiveContainer>
  );
}
