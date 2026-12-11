import { useNavigate } from 'react-router';
import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import { tableStyles } from './tableStyles.js';
import { COLUMNS } from '../utils/countries.js';
import { compactNumber, decimalNumber } from '../utils/formatters.js';

// Якщо даних немає (null), показуємо прочерк.
function show(value, formatter) {
  return value === null ? '-' : formatter.format(value);
}

// Показує рядки, а на клік по заголовку викликає onSort.
// Клік по рядку відкриває сторінку країни /country/<код>, зірочка додає країну в обране.
export default function CountriesTable({ rows, sortKey, direction, onSort }) {
  const navigate = useNavigate();
  const arrow = direction === 'asc' ? ' ▲' : ' ▼';

  return (
    <Card>
      <CardContent className="overflow-x-auto">
        <table className={tableStyles.table}>
          <thead>
            <tr>
              <th scope="col" className={tableStyles.headCell}><span className="sr-only">Обране</span></th>
              {COLUMNS.map((column) => (
                <th key={column.key} scope="col" className={tableStyles.headCell}>
                  <button type="button" className="cursor-pointer font-medium" onClick={() => onSort(column.key)}>
                    {column.label}
                    {column.key === sortKey && arrow}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.code}
                className={`${tableStyles.row} cursor-pointer`}
                onClick={() => navigate(`/country/${row.code}`)}
              >
                <td className={tableStyles.cell}>
                  <FavoriteButton code={row.code} name={row.name} />
                </td>
                <th scope="row" className={tableStyles.rowHeader}>{row.name}</th>
                <td className={tableStyles.cell}>{row.region}</td>
                <td className={tableStyles.cell}>{show(row.gdp, compactNumber)}</td>
                <td className={tableStyles.cell}>{show(row.population, compactNumber)}</td>
                <td className={tableStyles.cell}>{show(row.unemployment, decimalNumber)}</td>
                <td className={tableStyles.cell}>{show(row.lifeExpectancy, decimalNumber)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
