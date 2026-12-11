import { useParams } from 'react-router';
import { fetchCountryDetails } from '../api/worldBank.js';
import BackLink from '../components/BackLink.jsx';
import ChartWidget from '../components/ChartWidget.jsx';
import CountryInfo from '../components/CountryInfo.jsx';
import ErrorView from '../components/ErrorView.jsx';
import IndicatorsTable from '../components/IndicatorsTable.jsx';
import LoadingView from '../components/LoadingView.jsx';
import NotFoundView from '../components/NotFoundView.jsx';
import useFetch from '../hooks/useFetch.js';
import { INDICATORS } from '../utils/indicators.js';

// Сторінка деталей /country/:code.
// Код країни береться з адреси (useParams), тому сторінку можна відкрити прямим посиланням.
// Той самий ChartWidget, що й на дашборді, тут показує динаміку показника за роками (варіант 11).
export default function CountryPage() {
  const { code } = useParams();
  const { data, loading, error } = useFetch(fetchCountryDetails, { code });

  if (loading) {
    return <LoadingView />;
  }
  if (error) {
    return <ErrorView message={error} />;
  }
  if (data === null) {
    return <NotFoundView title="Країну не знайдено">Країни з кодом «{code}» немає у World Bank.</NotFoundView>;
  }

  return (
    <>
      <BackLink />
      <CountryInfo country={data} />
      <ChartWidget
        title="Динаміка показника"
        subtitle="2010-2024, дані World Bank"
        data={[...data.years].reverse()} // API дає роки від нових до старих, а на графіку 2010 має бути зліва
        xKey="year"
        indicators={INDICATORS}
      />
      <IndicatorsTable years={data.years} />
    </>
  );
}
