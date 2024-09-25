import { createBrowserRouter } from 'react-router-dom';
import MainLayout from 'layouts/main';

// @pages
import { dashboard } from './dashboard';
import { noMatch } from './404';
import { setup } from './setup';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [dashboard, noMatch, setup],
  },
]);
