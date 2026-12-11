import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import SectionHeader from './SectionHeader.jsx';
import { tableStyles } from './tableStyles.js';
import { INDICATORS } from '../utils/indicators.js';

// Таблиця показників країни за роками: рядок - рік, колонка - показник.
export default function IndicatorsTable({ years }) {
  return (
    <Card>
      <SectionHeader title="Показники за роками" subtitle="Прочерк - даних немає" />
      <CardContent className="overflow-x-auto">
        <table className={tableStyles.table}>
          <thead>
            <tr>
              <th scope="col" className={tableStyles.headCell}>Рік</th>
              {INDICATORS.map((indicator) => (
                <th key={indicator.key} scope="col" className={tableStyles.headCell}>{indicator.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years.map((row) => (
              <tr key={row.year} className={tableStyles.row}>
                <th scope="row" className={tableStyles.rowHeader}>{row.year}</th>
                {INDICATORS.map((indicator) => (
                  <td key={indicator.key} className={tableStyles.cell}>
                    {row[indicator.key] === null ? '-' : indicator.format.format(row[indicator.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
