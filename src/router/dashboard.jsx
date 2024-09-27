import React, { lazy } from 'react';

import Loadable from './loadable';
const Dashboard = Loadable(lazy(() => import('pages/dashboard')));

export const dashboard = {
  path: '/',
  element: <Dashboard />
};
