import React, { lazy } from 'react';

import { setup as setupPathObj } from 'layouts/navigation';
import Loadable from './loadable';
const Setup = Loadable(lazy(() => import('pages/setup')));

export const setup = {
  path: setupPathObj.path,
  element: <Setup />
};
