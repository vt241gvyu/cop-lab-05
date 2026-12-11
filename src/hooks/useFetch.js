import { useEffect, useState } from 'react';

// Загальний хук завантаження даних.
// fetcher - функція (params) => Promise з даними; має бути стабільною (оголошеною поза компонентом).
// params - об'єкт параметрів запиту; новий запит іде, коли змінюється його вміст.
// Повертає { data, loading, error }.
export default function useFetch(fetcher, params) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Порівнюємо параметри за вмістом, а не за посиланням на об'єкт.
  const paramsKey = JSON.stringify(params);

  useEffect(() => {
    let ignore = false; // true, якщо параметри змінились або компонент зник до відповіді

    setLoading(true);
    setError(null);

    fetcher(JSON.parse(paramsKey))
      .then((result) => {
        if (!ignore) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [fetcher, paramsKey]);

  return { data, loading, error };
}
