import React, { lazy } from 'react';

import {
  preventiveMaintenance as preventiveMaintenanceObj,
  preventiveMaintenance_add as preventiveMaintenance_addObj,
  removeLeadingSlash
} from 'layouts/navigation';
import Loadable from './loadable';
const PreventiveMaintenance = Loadable(lazy(() => import('pages/preventive-maintenance')));
const AddPreventiveMaintenance = Loadable(lazy(() => import('pages/preventive-maintenance/add')));

export const preventiveMaintenance = {
  path: preventiveMaintenanceObj.path,
  element: <PreventiveMaintenance />
};

export const preventiveMaintenance_add = {
  path: removeLeadingSlash(preventiveMaintenance_addObj.parent.path),
  children: [
    { path: removeLeadingSlash(preventiveMaintenance_addObj.path), element: <AddPreventiveMaintenance /> },
    { path: `${removeLeadingSlash(preventiveMaintenance_addObj.path)}/:id`, element: <AddPreventiveMaintenance /> }
  ]
};
