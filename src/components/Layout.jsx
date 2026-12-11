import { useSelector } from 'react-redux';
import { NavLink, Outlet } from 'react-router';
import { selectTheme } from '../store/selectors.js';
import ThemeToggle from './ThemeToggle.jsx';

// Спільна оболонка всіх сторінок. Тему бере зі store через селектор і ставить data-theme,
// від якого залежать CSS-змінні кольорів.
export default function Layout() {
  const theme = useSelector(selectTheme);

  return (
    <div className="min-h-screen bg-background text-foreground" data-theme={theme}>
      <main className="mx-auto grid w-[min(1040px,calc(100%-2rem))] grid-cols-[minmax(0,1fr)] gap-6 pb-14 pt-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Світова економіка</h1>
            <p className="mt-1 text-muted-foreground">Показники країн за даними World Bank</p>
            <nav className="mt-3 flex gap-4 text-sm">
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? 'font-semibold underline' : 'text-muted-foreground hover:underline')}
              >
                Дашборд
              </NavLink>
            </nav>
          </div>
          <ThemeToggle />
        </header>
        <Outlet />
      </main>
    </div>
  );
}
