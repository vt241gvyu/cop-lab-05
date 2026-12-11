import { Link } from 'react-router';

// Кнопка "Назад" на головну сторінку.
export default function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex h-9 w-fit items-center rounded-md border border-input bg-background px-4 text-sm font-medium shadow-xs hover:bg-accent"
    >
      ← Назад до списку
    </Link>
  );
}
