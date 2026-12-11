import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import KpiCard from './KpiCard.jsx';
import SectionHeader from './SectionHeader.jsx';
import { compactNumber, decimalNumber } from '../utils/formatters.js';
import { averageBy, sumBy } from '../utils/countries.js';

// Presentational: рахує KPI з країн, які прийшли в props (уже відфільтровані формою).
export default function RegionKpis({ countries }) {
  return (
    <Card>
      <SectionHeader title="Ключові показники" subtitle={`Країн у вибірці: ${countries.length}`} />
      <CardContent className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        <KpiCard label="Сумарний ВВП" value={compactNumber.format(sumBy(countries, 'gdp'))} unit="дол. США" />
        <KpiCard label="Населення регіону" value={compactNumber.format(sumBy(countries, 'population'))} unit="осіб" />
        <KpiCard
          label="Середня тривалість життя"
          value={decimalNumber.format(averageBy(countries, 'lifeExpectancy'))}
          unit="років"
        />
      </CardContent>
    </Card>
  );
}
