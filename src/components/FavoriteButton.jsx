import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice.js';
import { selectIsFavorite } from '../store/selectors.js';

// Зірочка «обране» для однієї країни. Сама знає, чи країна в обраному (селектор),
// і сама змінює це через dispatch. Батько передає тільки code і name.
export default function FavoriteButton({ code, name }) {
  // Селектор з параметром code, тому передаємо стрілочну функцію.
  const isFavorite = useSelector((state) => selectIsFavorite(state, code));
  const dispatch = useDispatch();

  function handleClick(event) {
    // Кнопка стоїть у рядку таблиці: без цього клік відкрив би сторінку країни.
    event.stopPropagation();
    dispatch(toggleFavorite({ code, name }));
  }

  return (
    <button
      type="button"
      className={`cursor-pointer text-lg leading-none ${isFavorite ? 'text-amber-500' : 'text-muted-foreground hover:text-foreground'}`}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Прибрати ${name} з обраного` : `Додати ${name} в обране`}
      title={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
      onClick={handleClick}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  );
}
