import NotFoundView from '../components/NotFoundView.jsx';

// Сторінка для адреси, якої немає серед маршрутів.
export default function NotFoundPage() {
  return <NotFoundView title="Сторінку не знайдено">Такої сторінки в застосунку немає.</NotFoundView>;
}
