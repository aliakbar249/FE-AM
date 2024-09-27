import React, { lazy } from 'react';

import { preventiveMaintenance as preventiveMaintenanceObj } from 'layouts/navigation';
import Loadable from './loadable';
const PreventiveMaintenance = Loadable(lazy(() => import('pages/preventive-maintenance')));

export const preventiveMaintenance = {
  path: preventiveMaintenanceObj.path,
  element: <PreventiveMaintenance />
};
