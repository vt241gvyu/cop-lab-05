import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import FavoriteButton from './FavoriteButton.jsx';
import SectionHeader from './SectionHeader.jsx';

// Загальна інформація про країну - поля, яких немає в таблиці на головній.
// Зірочка поруч із назвою показує той самий стан «обраного», що й таблиця.
export default function CountryInfo({ country }) {
  return (
    <Card>
      <SectionHeader title={country.name} subtitle="Загальна інформація">
        <span className="flex items-center gap-2 text-sm text-muted-foreground">
          <FavoriteButton code={country.code} name={country.name} />
          Обране
        </span>
      </SectionHeader>
      <CardContent>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <InfoField label="Код країни" value={country.code} />
          <InfoField label="Регіон" value={country.region} />
          <InfoField label="Столиця" value={country.capital} />
          <InfoField label="Рівень доходу" value={country.incomeLevel} />
          <InfoField label="Тип кредитування World Bank" value={country.lendingType} />
          <InfoField label="Координати столиці" value={`${country.latitude}, ${country.longitude}`} />
        </dl>
      </CardContent>
    </Card>
  );
}

function InfoField({ label, value }) {
  return (
    <div className="grid gap-1">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value || '-'}</dd>
    </div>
  );
}
