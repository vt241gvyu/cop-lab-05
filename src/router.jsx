import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout.jsx';
import CountryPage from './pages/CountryPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Маршрути застосунку. Layout - спільна оболонка (шапка + Outlet),
// дочірні маршрути підставляються в її Outlet.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'country/:code', element: <CountryPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
