import React, { lazy } from 'react';

import { removeLeadingSlash, workOrder as workOrderObj, work_add as workOrder_addObj } from 'layouts/navigation';
import Loadable from './loadable';
const WorkOrders = Loadable(lazy(() => import('pages/work-orders')));
const AddWorkOrders = Loadable(lazy(() => import('pages/work-orders/add')));

export const workOrders = {
  path: workOrderObj.path,
  element: <WorkOrders />
};

export const workOrder_add = {
  path: removeLeadingSlash(workOrder_addObj.parent.path),
  children: [
    { path: removeLeadingSlash(workOrder_addObj.path), element: <AddWorkOrders /> },
    { path: `${removeLeadingSlash(workOrder_addObj.path)}/:id`, element: <AddWorkOrders /> }
  ]
};
