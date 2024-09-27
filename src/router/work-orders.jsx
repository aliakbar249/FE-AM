import React from 'react';
import { workOrder as workOrderObj } from 'layouts/navigation';
import WorkOrders from '../pages/work-orders';

export const workOrders = {
  path: workOrderObj.path,
  element: <WorkOrders />
};
