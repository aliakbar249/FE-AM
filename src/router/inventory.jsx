import React, { lazy } from 'react';

import { inventory as inventoryObj } from 'layouts/navigation';
import Loadable from './loadable';
const Inventory = Loadable(lazy(() => import('pages/inventory')));

export const inventory = {
  path: inventoryObj.path,
  element: <Inventory />
};
