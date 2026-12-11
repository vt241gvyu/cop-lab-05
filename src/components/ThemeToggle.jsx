import { useDispatch, useSelector } from 'react-redux';
import { selectTheme } from '../store/selectors.js';
import { toggleTheme } from '../store/themeSlice.js';

// Перемикач теми. Props не потрібні: тема читається селектором, зміна - через dispatch.
export default function ThemeToggle() {
  const theme = useSelector(selectTheme);
  const dispatch = useDispatch();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      className="inline-flex cursor-pointer items-center gap-2.5 font-medium"
      onClick={() => dispatch(toggleTheme())}
    >
      <span className={`relative h-5 w-9 rounded-full transition-colors ${isDark ? 'bg-primary' : 'bg-input'}`}>
        <span
          className={`absolute left-0.5 top-0.5 size-4 rounded-full bg-background shadow-xs transition-transform ${isDark ? 'translate-x-4' : ''}`}
        />
      </span>
      Темна тема
    </button>
  );
}
