import React, { lazy } from 'react';

import Loadable from './loadable';
const NoMatch = Loadable(lazy(() => import('pages/404')));

export const noMatch = {
  path: '*',
  element: <NoMatch />
};
