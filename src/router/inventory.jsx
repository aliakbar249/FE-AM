import React, { lazy } from 'react';

import { inventory as inventoryObj, removeLeadingSlash } from 'layouts/navigation';
import Loadable from './loadable';
const Inventory = Loadable(lazy(() => import('pages/inventory')));

export const inventory = {
  path: removeLeadingSlash(inventoryObj.path),
  element: <Inventory />
};
