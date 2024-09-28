import React, { lazy } from 'react';

import { assets as assetsObj, removeLeadingSlash } from 'layouts/navigation';
import Loadable from './loadable';
const Assets = Loadable(lazy(() => import('pages/asset')));

export const assets = {
  path: removeLeadingSlash(assetsObj.path),
  element: <Assets />
};
