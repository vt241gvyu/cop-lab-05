import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import Card from './Card.jsx';
import CardContent from './CardContent.jsx';
import SectionHeader from './SectionHeader.jsx';
import { removeFavorite } from '../store/favoritesSlice.js';
import { selectFavorites } from '../store/selectors.js';

// Список обраних країн. Дані - зі store, видалення - через dispatch.
export default function FavoritesPanel() {
  const favorites = useSelector(selectFavorites);
  const dispatch = useDispatch();

  return (
    <Card>
      <SectionHeader title="Обране" subtitle={`Країн в обраному: ${favorites.length}`} />
      <CardContent>
        {favorites.length === 0 ? (
          <p className="text-muted-foreground">Обраних країн поки немає. Натисніть ☆ у таблиці або на сторінці країни.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {favorites.map((item) => (
              <li key={item.code} className="flex items-center gap-2 rounded-md border px-3 py-1.5">
                <Link to={`/country/${item.code}`} className="font-medium hover:underline">{item.name}</Link>
                <button
                  type="button"
                  className="cursor-pointer text-muted-foreground hover:text-destructive"
                  aria-label={`Прибрати ${item.name} з обраного`}
                  onClick={() => dispatch(removeFavorite(item.code))}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
