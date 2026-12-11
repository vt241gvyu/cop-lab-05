import { CHART_TYPES } from '../store/chartSlice.js';

// Перемикач типу графіка. Контрольований компонент: поточний тип - value,
// вибір нового - onChange(type). Звідки береться value, він не знає.
export default function ChartTypeSwitcher({ value, onChange }) {
  return (
    <div className="inline-flex rounded-md border border-input p-0.5" role="group" aria-label="Тип графіка">
      {CHART_TYPES.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          className={`h-8 cursor-pointer rounded px-3 text-sm font-medium ${
            option.value === value ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
          }`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
