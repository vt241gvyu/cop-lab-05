import { useSelector } from 'react-redux';
import { fetchCountries } from '../api/worldBank.js';
import useDebounce from '../hooks/useDebounce.js';
import useFetch from '../hooks/useFetch.js';
import { selectFilters } from '../store/selectors.js';
import { filterByName } from '../utils/filters.js';
import CountriesDashboard from './CountriesDashboard.jsx';
import EmptyView from './EmptyView.jsx';
import ErrorView from './ErrorView.jsx';
import LoadingView from './LoadingView.jsx';

// Container: фільтри зі store (селектор) -> затримка -> завантаження -> таблиця й KPI.
export default function CountriesContainer() {
  const filters = useSelector(selectFilters);
  const debouncedFilters = useDebounce(filters, 400);

  // Регіон і рівень доходу фільтрує API, тому вони йдуть у параметри запиту.
  const { data, loading, error } = useFetch(fetchCountries, {
    region: debouncedFilters.region,
    incomeLevel: debouncedFilters.incomeLevel,
  });

  // Пошуку за назвою в API немає, тому фільтруємо вже завантажені країни.
  const countries = data ? filterByName(data, debouncedFilters.search) : [];

  if (loading) {
    return <LoadingView />;
  }
  if (error) {
    return <ErrorView message={error} />;
  }
  if (countries.length === 0) {
    return <EmptyView />;
  }
  return <CountriesDashboard countries={countries} limit={debouncedFilters.limit} />;
}
