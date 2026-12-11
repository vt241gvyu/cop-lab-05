import { useDispatch, useSelector } from 'react-redux';
import Card from './Card.jsx';
import SectionHeader from './SectionHeader.jsx';
import SelectField from './SelectField.jsx';
import TextField from './TextField.jsx';
import { resetFilters, setFilter } from '../store/filtersSlice.js';
import { selectFilters } from '../store/selectors.js';
import { INCOME_OPTIONS, LIMIT_OPTIONS, REGION_OPTIONS } from '../utils/filters.js';

// Панель фільтрів. Значення полів читаються зі store селектором,
// а кожна зміна - це dispatch(setFilter(...)). Свого стану форма не має.
export default function FiltersForm() {
  const filters = useSelector(selectFilters);
  const dispatch = useDispatch();

  // Повертає обробник для поля name: value -> екшен setFilter.
  function changeField(name) {
    return (value) => dispatch(setFilter({ name, value }));
  }

  return (
    <Card>
      <form onSubmit={(event) => event.preventDefault()}>
        <SectionHeader title="Фільтри" subtitle="Пошук і вибірка країн">
          <button
            type="button"
            className="h-9 cursor-pointer rounded-md border border-input bg-background px-4 text-sm font-medium shadow-xs hover:bg-accent"
            onClick={() => dispatch(resetFilters())}
          >
            Скинути фільтри
          </button>
        </SectionHeader>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 p-4 sm:p-6">
          <TextField label="Пошук за назвою" placeholder="Напр. Poland" value={filters.search} onChange={changeField('search')} />
          <SelectField label="Регіон" options={REGION_OPTIONS} value={filters.region} onChange={changeField('region')} />
          <SelectField label="Рівень доходу" options={INCOME_OPTIONS} value={filters.incomeLevel} onChange={changeField('incomeLevel')} />
          <SelectField label="Показати" options={LIMIT_OPTIONS} value={filters.limit} onChange={changeField('limit')} />
        </div>
      </form>
    </Card>
  );
}
