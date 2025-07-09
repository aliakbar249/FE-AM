import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

// @project
import AuthProvider from 'context/auth-provider';
import MainLayout from 'layouts/main';
import MinimalLayout from 'layouts/minimal';

// @pages
import { dashboard } from './dashboard';
import { noMatch } from './404';
import { configuration } from './configuration';
import { login } from './login';
import { workOrder_add, workOrders } from './work-orders';
import { workRequests, workRequest_add } from './work-request';
import { locations, location_add } from './locations';
import { inventory } from './inventory';
import { assets, assets_add } from './assets';
import ProtectedRoute from './protected';
import { type_add } from './types';
import { status_add } from './status';
import { measurement_add } from './measurement';
import { meter_add, meter } from './meter';
import { safety, safety_add } from './safety';
import { store_add } from './store';
import { supplier, supplier_add } from './supplier';
import { item_add } from './item';
import { receipt_add } from './receipt';
import { integrations } from './integrations';
import { preventiveMaintenance, preventiveMaintenance_add } from './preventive-maintenance';
import { workOrdersChart } from './workOrderChartsDetails';
import { Reporting } from './reporting';
import { jobplan, jobplan_add } from './jobPlan';
import { assetDownTimeChart } from './assetDownTimeChart';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthProvider />,
    children: [
      noMatch,
      {
        path: '/',
        element: <MainLayout />,
        children: [
          {
            path: '/',
            element: <ProtectedRoute />,
            children: [
              dashboard,
              locations,
              assets,
              meter,
              safety,
              supplier,
              configuration,
              inventory,
              workOrders,
              workRequests,
              inventory,
              integrations,
              type_add,
              status_add,
              measurement_add,
              meter_add,
              safety_add,
              store_add,
              supplier_add,
              item_add,
              receipt_add,
              location_add,
              assets_add,
              workOrder_add,
              workRequest_add,
              preventiveMaintenance,
              preventiveMaintenance_add,
              Reporting,
              workOrdersChart,
              assetDownTimeChart,
              jobplan,
              jobplan_add
            ]
          }
        ]
      },
      {
        path: '/auth',
        element: <MinimalLayout />,
        children: [login]
      }
    ]
  }
]);
