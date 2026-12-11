import { RouterProvider } from 'react-router';
import { router } from './router.jsx';

// Тема, фільтри й обране тепер живуть у Redux store (див. main.jsx),
// тому контекст-провайдери тут більше не потрібні.
export default function App() {
  return <RouterProvider router={router} />;
}
