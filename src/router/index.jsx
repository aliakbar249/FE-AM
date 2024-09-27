import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from 'layouts/main';
import MinimalLayout from 'layouts/minimal';

// @pages
import { dashboard } from './dashboard';
import { noMatch } from './404';
import { setup } from './setup';
import { login } from './login';
import { workOrders } from './work-orders';
import { locations } from './locations';
import { inventory } from './inventory';
import { assets } from './assets';
import { preventiveMaintenance } from './preventive-maintenance';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [dashboard, noMatch, setup, workOrders, locations, inventory, assets, preventiveMaintenance]
  },
  {
    path: '/auth',
    element: <MinimalLayout />,
    children: [login]
  }
]);
