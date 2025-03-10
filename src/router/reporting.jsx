import React from 'react';
import { Reporting as ReportingObj } from 'layouts/navigation';
import { workOrdersChart } from './workOrderChartsDetails';
import { assetDownTimeChart } from './assetDownTimeChart';

const ReportingLayout = React.lazy(() => import('layouts/ReportingLayout'));

export const Reporting = {
  path: ReportingObj.path,
  element: (
    <React.Suspense fallback={<div>Loading...</div>}>
      <ReportingLayout />
    </React.Suspense>
  ),
  children: [workOrdersChart, assetDownTimeChart]
};
