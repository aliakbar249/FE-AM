import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { status as statusObj, status_add as status_addObj, removeLeadingSlash, configuration } from 'layouts/navigation';

// pages
const Status = Loadable(lazy(() => import('pages/status')));
const AddStatus = Loadable(lazy(() => import('pages/status/add')));

export const status = {
  path: removeLeadingSlash(statusObj.path),
  element: <Status />
};

export const status_add = {
  path: removeLeadingSlash(configuration.path) + status_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(status_addObj.path), element: <AddStatus /> },
    { path: `${removeLeadingSlash(status_addObj.path)}/:id`, element: <AddStatus /> }
  ]
};
