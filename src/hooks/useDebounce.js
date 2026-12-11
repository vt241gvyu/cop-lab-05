import { useEffect, useState } from 'react';

// Повертає value, але із затримкою: нове значення з'являється лише тоді,
// коли value не змінювалось delay мс. Кожна зміна скасовує попередній таймер.
export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
