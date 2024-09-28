import React, { lazy } from 'react';

import { location as locationsObj, removeLeadingSlash } from 'layouts/navigation';
import Loadable from './loadable';
const Locations = Loadable(lazy(() => import('pages/locations')));

export const locations = {
  path: removeLeadingSlash(locationsObj.path),
  element: <Locations />
};
