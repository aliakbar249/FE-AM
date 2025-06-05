import React, { lazy } from 'react';
import Loadable from './loadable';

import { workRequest as workRequestObj, workRequest_add as workRequest_addObj, removeLeadingSlash } from 'layouts/navigation';

const WorkRequests = Loadable(lazy(() => import('pages/work-request')));
const WorkRequest_add = Loadable(lazy(() => import('pages/work-request/add')));

export const workRequests = {
  path: removeLeadingSlash(workRequestObj.path),
  element: <WorkRequests />
};

export const workRequest_add = {
  path: removeLeadingSlash(workRequest_addObj.parent.path),
  children: [
    { path: removeLeadingSlash(workRequest_addObj.path), element: <WorkRequest_add /> },
    { path: `${removeLeadingSlash(workRequest_addObj.path)}/:id`, element: <WorkRequest_add /> }
  ]
};
