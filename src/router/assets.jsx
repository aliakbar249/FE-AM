import React, { lazy } from 'react';

import { assets as assetsObj } from 'layouts/navigation';
import Loadable from './loadable';
const Assets = Loadable(lazy(() => import('pages/asset')));

export const assets = {
  path: assetsObj.path,
  element: <Assets />
};
