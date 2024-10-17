import React, { lazy } from 'react';

import { location as locationsObj, location_add as location_addObj, removeLeadingSlash, setup } from 'layouts/navigation';
import Loadable from './loadable';
const Locations = Loadable(lazy(() => import('pages/locations')));
const AddLocations = Loadable(lazy(() => import('pages/locations/add')));

export const locations = {
  path: removeLeadingSlash(locationsObj.path),
  element: <Locations />
};

export const location_add = {
  path: removeLeadingSlash(setup.path) + location_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(location_addObj.path), element: <AddLocations /> },
    { path: `${removeLeadingSlash(location_addObj.path)}/:id`, element: <AddLocations /> }
  ]
};
