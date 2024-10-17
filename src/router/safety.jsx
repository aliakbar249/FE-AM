import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { safety as safetyObj, safety_add as safety_addObj, removeLeadingSlash, setup } from 'layouts/navigation';

// pages
const Safety = Loadable(lazy(() => import('pages/safety')));
const AddSafety = Loadable(lazy(() => import('pages/safety/add')));

export const safety = {
  path: removeLeadingSlash(safetyObj.path),
  element: <Safety />
};

export const safety_add = {
  path: removeLeadingSlash(setup.path) + safety_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(safety_addObj.path), element: <AddSafety /> },
    { path: `${removeLeadingSlash(safety_addObj.path)}/:id`, element: <AddSafety /> }
  ]
};
