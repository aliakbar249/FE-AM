import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { meter as meterObj, meter_add as meter_addObj, removeLeadingSlash, setup } from 'layouts/navigation';

// pages
const Meter = Loadable(lazy(() => import('pages/meter')));
const AddMeter = Loadable(lazy(() => import('pages/meter/add')));

export const meter = {
  path: removeLeadingSlash(meterObj.path),
  element: <Meter />
};

export const meter_add = {
  path: removeLeadingSlash(setup.path) + meter_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(meter_addObj.path), element: <AddMeter /> },
    { path: `${removeLeadingSlash(meter_addObj.path)}/:id`, element: <AddMeter /> }
  ]
};
