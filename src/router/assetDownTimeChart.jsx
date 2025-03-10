import React, { lazy, Suspense } from 'react';

const AssetDownTimeChart = lazy(() => import('pages/dashboard/assetDownTimeChart/AssetDownTimeChart'));
import { Reporting as ReportingObj, assetDownTimeChartNav as assetDownTimeChartNavObj } from 'layouts/navigation';

export const assetDownTimeChart = {
  path: assetDownTimeChartNavObj.path,
  element: (
    <Suspense fallback={<div>Loading...</div>}>
      <AssetDownTimeChart />
    </Suspense>
  )
};
export const Reporting = {
  path: ReportingObj.path,
  children: [assetDownTimeChart]
};
