import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import {
  measurement as measurementObj,
  measurement_add as measurement_addObj,
  removeLeadingSlash,
  configuration
} from 'layouts/navigation';

// pages
const Measurement = Loadable(lazy(() => import('pages/measurement')));
const AddMeasurement = Loadable(lazy(() => import('pages/measurement/add')));

export const measurement = {
  path: removeLeadingSlash(measurementObj.path),
  element: <Measurement />
};

export const measurement_add = {
  path: removeLeadingSlash(configuration.path) + measurement_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(measurement_addObj.path), element: <AddMeasurement /> },
    { path: `${removeLeadingSlash(measurement_addObj.path)}/:id`, element: <AddMeasurement /> }
  ]
};
