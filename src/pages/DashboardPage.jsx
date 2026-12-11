import CountriesContainer from '../components/CountriesContainer.jsx';
import FavoritesPanel from '../components/FavoritesPanel.jsx';
import FiltersForm from '../components/FiltersForm.jsx';

// Головна сторінка: фільтри, обране, KPI, графік і таблиця країн.
// Жодних props: компоненти самі читають потрібні дані зі store через селектори.
export default function DashboardPage() {
  return (
    <>
      <FiltersForm />
      <FavoritesPanel />
      <CountriesContainer />
    </>
  );
}
