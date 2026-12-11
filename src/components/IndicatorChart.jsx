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

// Для кожного типу - свій контейнер Recharts і своя "фігура" для серії.
const CHARTS = {
  bar: { Chart: BarChart, Series: Bar },
  line: { Chart: LineChart, Series: Line },
  area: { Chart: AreaChart, Series: Area },
};

// Кольори беруться з CSS-змінних теми, тому графік правильно виглядає і в темній темі.
const AXIS_TICK = { fill: 'var(--muted-foreground)', fontSize: 12 };
const TOOLTIP_STYLE = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8 };

// Презентаційний компонент графіка. Нічого не знає про store:
// дані, вісь X, серія й тип графіка приходять через props.
// type: 'bar' | 'line' | 'area'; series: { key, label, format }.
export default function IndicatorChart({ data, xKey, series, type }) {
  const { Chart, Series } = CHARTS[type] ?? CHARTS.bar;
  const manyLabels = data.length > 8; // довгі назви країн повертаємо під кутом

  return (
    <ResponsiveContainer width="100%" height={320}>
      <Chart data={data} margin={{ top: 8, right: 16, bottom: manyLabels ? 48 : 8, left: 8 }}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis
          dataKey={xKey}
          tick={AXIS_TICK}
          interval={0}
          angle={manyLabels ? -40 : 0}
          textAnchor={manyLabels ? 'end' : 'middle'}
        />
        <YAxis tick={AXIS_TICK} width={72} tickFormatter={(value) => series.format.format(value)} />
        <Tooltip
          contentStyle={TOOLTIP_STYLE}
          cursor={{ fill: 'var(--muted)', stroke: 'var(--border)' }}
          formatter={(value) => [series.format.format(value), series.label]}
        />
        <Series
          dataKey={series.key}
          name={series.label}
          type="monotone"
          stroke="var(--primary)"
          fill="var(--primary)"
          fillOpacity={type === 'area' ? 0.2 : 1}
          strokeWidth={2}
          connectNulls
        />
      </Chart>
    </ResponsiveContainer>
  );
}
