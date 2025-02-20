import React, { lazy, Suspense } from 'react';

const WorkOrdersChart = lazy(() => import('pages/dashboard/workOrderChart/WorkOrderChart'));
import { Reporting as ReportingObj, workOrdersChartNav as workOrdersChartNavObj } from 'layouts/navigation';

export const workOrdersChart = {
  path: workOrdersChartNavObj.path,
  element: (
    <Suspense fallback={<div>Loading...</div>}>
      <WorkOrdersChart />
    </Suspense>
  )
};
export const Reporting = {
  path: ReportingObj.path,
  children: [workOrdersChart]
};
