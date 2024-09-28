import React, { lazy } from 'react';

import { workOrder as workOrderObj } from 'layouts/navigation';
import Loadable from './loadable';
const WorkOrders = Loadable(lazy(() => import('pages/work-orders')));

export const workOrders = {
  path: workOrderObj.path,
  element: <WorkOrders />
};
